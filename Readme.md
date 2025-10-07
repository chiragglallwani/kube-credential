# Kube Credential — Aadhaar Credential Issuance & Verification

**Name:** _Chirag Lalwani_ • *chiragglallwani@gmail.com* • _+919773444890_

This is a microservice-based web application that **issues** and **verifies** Aadhaar-style credentials. It includes:

- Two Node.js (TypeScript) backend services:

  - **Issuance Service** — issues encrypted credentials and returns the worker (pod) that handled the request.
  - **Verification Service** — verifies submitted credentials and returns worker ID and timestamp.

- A React (TypeScript) frontend with two pages:

  - **Issue** (create Aadhaar credential)
  - **Verify** (verify previously issued credential)

- Containerization via **Docker**, local **Docker Compose** dev, and **Kubernetes** manifests.
- Deployable on **AWS free tier** (frontend + backend), with documentation for infra & CI.
- Unit tests across backend and frontend.

---

## 1) Problem Statement & Scope

I have implemented a **simple credential issuance and verification system** for Aadhaar-style data:

- **Credential fields (required):** `name`, `address`, `dob`, `gender`, `aadhaarNumber` (12-digit), plus generated fields: `credentialId`, `issuedAt`, `workerId`.
- **Security:** All PII is **encrypted at rest** using AES-256-GCM before persistence so that raw values are never readable in storage.
- **Idempotency:** Re-issuing the same credential (same normalized identity) returns a message that it already exists.
- **Observability:** Responses include the **worker/pod identifier** (e.g., `credential issued by worker-<pod-name>`).

---

## 2) High-Level Architecture

```
monorepo
├─ apps/
│  ├─ frontend/              # React (TS): Issue + Verify pages
│  ├─ issuance-service/      # Node (TS) API: POST /issue, GET /health
│  └─ verification-service/  # Node (TS) API: POST /verify, GET /health
├─ infra/
│  ├─ docker/                # Dockerfiles + docker-compose.yml (local)
│  ├─ k8s/                   # Kubernetes manifests (deployments, services, ingress)
│  └─ aws/                   # IaC snippets, notes for S3/CloudFront, EC2+k3s
├─ packages/
│  ├─ crypto-kit/            # Shared lib: AES-256-GCM, hashing, validation
│  ├─ types/                 # Shared TypeScript types & zod schemas
│  └─ utils/                 # Logger, config loader, normalization utils
└─ README.md
```

- **Microservices:** Issuance & Verification are **separate deployments** (independently scalable).
- **Persistence:** Each backend service maintains its **own persistence** (SQLite by default). Verification consults Issuance via an **internal API call** and caches results in its own DB for performance (satisfies “each API should maintain its own persistence layer”).
- **Worker ID:** Each pod exposes its Kubernetes **pod name** via the Downward API and returns it in responses (e.g., `worker-n`).
- **Encryption:** AES-256-GCM with a 256-bit key provided via env/SSM Parameter Store. Fields are encrypted before DB insert.
- **Fingerprinting/Idempotency:** A **deterministic fingerprint** (SHA-256) of normalized PII (e.g., lowercase name, trimmed address, ISO DOB, gender, Aadhaar #) prevents duplicates without storing plaintext.

---

## 3) Data Model (Encrypted at Rest)

**Issuance DB (SQLite)**

| Column         | Type      | Notes                                         |
| -------------- | --------- | --------------------------------------------- |
| id             | TEXT (PK) | UUID v4 (`credentialId`)                      |
| subject_hash   | TEXT      | SHA-256 of normalized input (for idempotency) |
| payload_cipher | BLOB/TEXT | AES-256-GCM ciphertext (base64)               |
| payload_nonce  | BLOB/TEXT | 96-bit nonce                                  |
| payload_tag    | BLOB/TEXT | 128-bit GCM tag                               |
| issued_at      | TEXT      | ISO timestamp                                 |
| worker_id      | TEXT      | Kubernetes pod name                           |

**Verification DB (SQLite)**

| Column         | Type      | Notes                                     |
| -------------- | --------- | ----------------------------------------- |
| subject_hash   | TEXT (PK) | Cached key of issued credential           |
| verified_at    | TEXT      | ISO timestamp of last verification        |
| last_worker_id | TEXT      | Worker that handled the last verification |

---

## 4) API Design (JSON In/Out) — Required by Assignment

> Both Issuance and Verification endpoints accept credentials as **JSON**.

### 4.1 Issuance API

**POST** `/issue`
**Request (JSON):**

```json
{
  "name": "Chirag Lalwani",
  "address": "Gandhidham, Gujarat, India",
  "dob": "2001-01-03",
  "gender": "M",
  "aadhaarNumber": "123412341234"
}
```

**Rules:**

- Validate 12-digit Aadhaar pattern (`^\d{12}$`).
- Normalize & hash identity → `subject_hash`.
- If `subject_hash` exists → return “already issued”.

**Success (201):**

```json
{
  "message": "credential issued by worker-worker-abc123",
  "credentialId": "3c633b66-8c66-4a89-99cf-06e7d0b1a1c7",
  "issuedAt": "2025-10-07T14:01:13.421Z",
  "workerId": "worker-abc123"
}
```

**Already Issued (200):**

```json
{
  "message": "credential already issued by worker-worker-xyz789",
  "credentialId": "3c633b66-8c66-4a89-99cf-06e7d0b1a1c7",
  "issuedAt": "2025-10-06T09:35:00.000Z",
  "workerId": "worker-xyz789"
}
```

**Errors (4xx/5xx):** JSON with `error` and `details`.

### 4.2 Verification API

**POST** `/verify`
**Request (JSON):** _same shape as issuance_

**Success (200):**

```json
{
  "isValid": true,
  "message": "credential verified by worker-worker-ver-1122",
  "credentialId": "3c633b66-8c66-4a89-99cf-06e7d0b1a1c7",
  "verifiedAt": "2025-10-07T14:02:10.003Z",
  "issuedAt": "2025-10-06T09:35:00.000Z",
  "workerId": "worker-ver-1122"
}
```

**Invalid (404):**

```json
{ "isValid": false, "message": "credential not found" }
```

**How Verification Works**

1. Compute `subject_hash` from input (no plaintext DB lookup required).
2. Call Issuance internal endpoint `/internal/lookup?subject_hash=<...>` (private Service DNS).
3. If found, cache `subject_hash` & timestamp locally; return worker ID + timestamps.
4. If not found, return `isValid=false`.

---

## 5) Frontend (React + TypeScript)

- **Pages:**

  - `/issue`: Form (name, address, dob, gender [M/F/O], aadhaarNumber [12 digits]). On submit → POST `/issue`. Show toast & response (credentialId, issuedAt, workerId).
  - `/verify`: Same inputs → POST `/verify`. Show validity, credentialId, issuedAt (if valid), and workerId.

- **UX:** Form validation (zod + react-hook-form), accessible inputs, responsive layout.
- **Error Handling:** Inline field errors, API error banners, loading states.
- **Security:** No PII stored in frontend; requests sent over HTTPS only.

---

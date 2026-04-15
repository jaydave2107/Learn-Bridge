# EduCloud — React + Node + Docker

A small edtech platform: landing page, student dashboard, course pages with syllabus, and per-course quizzes. React frontend, Node/Express backend, in-memory data, served from a single container on port 3000.

## What's in it

- **Landing page** (`/`) — hero banner and popular course grid
- **Dashboard** (`/dashboard`) — enrolled courses with progress bars, upcoming classes
- **Course detail** (`/courses/:id`) — description, syllabus, enroll/unenroll, quiz button
- **Quiz** (`/courses/:id/quiz`) — per-course MCQs, scoring with correct/wrong highlighting
- **4 courses** hardcoded: Cloud Computing, Docker & K8s, React Fundamentals, System Design
- **All data in-memory** — enrollment state resets on container restart (by design)

## Project structure

```
quiz-app/
├── Dockerfile
├── .dockerignore
├── server/
│   ├── index.js         # Express API + static serving
│   ├── data.js          # Courses, quizzes, classes
│   └── package.json
└── client/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx     # Router bootstrap
        ├── App.jsx      # Nav + routes
        ├── styles.js    # Shared inline styles
        └── pages/
            ├── Landing.jsx
            ├── Dashboard.jsx
            ├── CourseDetail.jsx
            └── Quiz.jsx
```

## API endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/courses` | List all courses |
| GET | `/api/courses/:id` | Full course details + syllabus |
| GET | `/api/courses/:id/quiz` | Quiz questions (no answers) |
| POST | `/api/courses/:id/quiz/submit` | Grade submission |
| GET | `/api/dashboard` | Student name, enrolled courses, upcoming classes |
| POST | `/api/enroll` | `{courseId}` → add to enrollment |
| POST | `/api/unenroll` | `{courseId}` → remove from enrollment |

## Test locally

```bash
cd quiz-app
docker build -t quiz-app .
docker run -p 3000:3000 quiz-app
```

Open http://localhost:3000

---

## Deploy to EC2 (same as before)

If you already have an instance running from the previous version, just replace the code and rebuild:

```bash
# on EC2
docker stop quiz && docker rm quiz
docker rmi quiz-app
# pull new code (git pull OR re-scp from laptop)
cd quiz-app
docker build -t quiz-app .
docker run -d -p 3000:3000 --name quiz --restart unless-stopped quiz-app
```

Security group already has port 3000 open, so nothing to change there.

### Full fresh setup (if needed)

1. **Launch EC2:** Amazon Linux 2023, t3.micro, 16 GB storage, security group allows SSH (22) + Custom TCP (3000) from 0.0.0.0/0.
2. **SSH in:** `ssh -i your-key.pem ec2-user@<PUBLIC_IP>`
3. **Install Docker + git:**
   ```bash
   sudo yum update -y
   sudo yum install -y docker git
   sudo systemctl start docker && sudo systemctl enable docker
   sudo usermod -aG docker ec2-user
   exit
   ```
   Then SSH in again.
4. **Get code:** `git clone https://github.com/<you>/quiz-app.git && cd quiz-app`
5. **Build and run:**
   ```bash
   docker build -t quiz-app .
   docker run -d -p 3000:3000 --name quiz --restart unless-stopped quiz-app
   ```
6. **Open:** `http://<EC2_PUBLIC_IP>:3000`

### Build too slow / OOM on t2.micro

Build locally and ship the image over:

```bash
# laptop
docker build -t quiz-app .
docker save quiz-app | gzip > quiz-app-image.tar.gz
scp -i key.pem quiz-app-image.tar.gz ec2-user@<IP>:~
# on EC2
docker load < quiz-app-image.tar.gz
docker run -d -p 3000:3000 --name quiz --restart unless-stopped quiz-app
```

## Useful commands

```bash
docker ps                    # is it running?
docker logs quiz             # see API request logs
docker logs -f quiz          # tail live (great for the demo)
docker restart quiz          # restart (clears in-memory state)
docker stop quiz             # stop
```

## Demo talking points

1. Open the Dockerfile — explain stage 1 builds React, stage 2 copies the `dist` into a slim Node image.
2. Run `docker ps` on EC2 — show the running container.
3. Open the live URL, walk through: Landing → click a course → enroll → take quiz → submit → Dashboard shows it.
4. In another terminal: `docker logs -f quiz` — the prof sees real `GET /api/courses`, `POST /api/enroll` etc. logs as you click around. This makes the backend feel real.
5. Mention: state is in-memory, so `docker restart quiz` wipes enrollment back to defaults. A production version would use RDS/DynamoDB.

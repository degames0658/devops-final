# КТ 4. Итоговая: контейнеризация, CI/CD, мониторинг, Ansible

Репозиторий: <https://github.com/degames0658/devops-final> (публичный).

## Состав

| Файл | Назначение |
|---|---|
| `КТ4_Отчет.docx` | Отчёт со скриншотами всех трёх частей |
| `app.js`, `server.js` | Express-приложение: `/`, `/health`, `/metrics` (prom-client) |
| `app.test.js` | Три теста Jest + supertest |
| `Dockerfile`, `.dockerignore` | Образ на `node:20-alpine` |
| `docker-compose.yml` | Сервисы `app`, `prometheus`, `grafana` |
| `prometheus.yml` | Scrape-конфигурация цели `app:3000/metrics` |
| `grafana/provisioning/` | Datasource Prometheus для Grafana |
| `.github/workflows/ci-cd.yml` | lint → test → build-and-push (только main) |
| `deploy.yml` | Ansible-плейбук развёртывания в `/opt/devops-final` |
| `screenshots/` | Скриншоты для отчёта |

## Результаты

- Compose: три контейнера Up, приложение отвечает `DevOps Final Project`, `{"status":"ok"}`, отдаёт `http_requests_total` и `process_cpu_*`.
- Prometheus: цель `app` — **UP**; Grafana на `http://localhost:3001` (admin/admin), datasource Prometheus — default.
- Actions: push в `develop` — [run 49338010633](https://github.com/degames0658/devops-final/actions/runs/49338010633), Lint/Test успешны, Build пропущен. Push в `main` — [run 49337941988](https://github.com/degames0658/devops-final/actions/runs/49337941988), все три job успешны.
- ghcr.io: `ghcr.io/degames0658/devops-final:latest` и `:7ee9a6e9237a2b2f739db33c21fd13eb73324048`, digest `sha256:f6a16f61…f8ca02`; `docker pull` работает без авторизации.
- Ansible: первый запуск `ok=7 changed=4 skipped=1`, второй — `changed=0` (идемпотентность), стек развёрнут в `/opt/devops-final`.

## Осталось включить вручную

1. Сменить default branch репозитория с `master` на `main`: Settings → General → Default branch.
2. Branch protection для `main`: Settings → Branches → Require status checks to pass before merging → `Lint`, `Test`.
3. Аналогичное правило для `main` в `degames0658/devops-kt3`.

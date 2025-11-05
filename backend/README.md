# Crubotics Backend (Gov Edition)

This FastAPI backend exposes services aligned to the Trinidad & Tobago AI Agriculture Initiative:

- **/gov/youth/projects**: onboarding + progress tracking for youth farmers
- **/gov/payments**: stipend & incentive payout orchestration (CRU, USDT, WiPay-ready hooks)
- **/gov/export**: export compliance + batch certification tracker
- **/iot/fleet**: hooks for robot/farm device telemetry and commands (MQTT-ready)
- **/ml/adapt**: adaptive crop planning (weather/soil placeholders, pluggable models)
- **/integrations/ministries**: simplified integration webhooks and API passes

Environment configured via `.env` and `deployment/*` files.

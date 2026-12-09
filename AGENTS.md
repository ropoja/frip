# Frip Convoy App

## Product and scope

Frip is a mobile convoy tracking and group voice app for multi-car road trips toward a shared destination, using Google Maps services.

1. Shared trip creation, invite join, and live convoy map with destination route.
2. Telemetry sync and automated alerts: speeding, slowing down or lagging, prolonged stops, lost connectivity or stale telemetry.
3. Hands-free group voice conference call tied to the active trip room.
4. Future native extensions: Apple CarPlay, Android Auto, Apple Watch companion.

## Environment and build constraints

- Primary dev machine is Windows: use cross-platform Node, TypeScript and Expo tooling, with no Mac-only shell assumptions.
- Expo (React Native + TypeScript) with custom dev clients and EAS Build for native capabilities (background location, audio routing, CarPlay, Android Auto, Watch).
- Prefer working vertical slices over over-engineering or premature abstractions.

## Architecture rules (strict decoupling)

- `src/domain/`, `src/state/`: trip models, convoy member telemetry, anomaly alert evaluation, voice and connection status. Pure TypeScript, independent of React and head-unit or watch UIs.
- `src/services/`: platform adapters for Google Maps and routing, location capture, realtime transport, audio and voice, and future CarPlay, Android Auto and Watch bridges, all behind clear interfaces.
- `src/screens/`, `src/components/`: thin views that dispatch actions and render state, with no business rules or threshold math inside components.

## Working agreement

- One micro-ticket at a time. Do not touch unrelated files or invent unrequested features.
- Always state the exact files created or modified and how to verify (typecheck, lint, test, build, or device or simulator check).
- Explicit error handling and clear user-facing states: loading, empty, offline or degraded, error.

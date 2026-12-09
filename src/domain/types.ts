/**
 * Core convoy domain types.
 * Pure TypeScript — no React or React Native imports.
 */

/** Geographic coordinate used for destinations and telemetry. */
export interface GeoPoint {
  latitude: number;
  longitude: number;
}

/** Shared trip destination (name optional for map pin labels). */
export interface TripDestination {
  coordinate: GeoPoint;
  name?: string;
  address?: string;
}

/** High-level route summary toward the shared destination. */
export interface RouteSummary {
  distanceMeters: number;
  durationSeconds: number;
  polylineEncoded?: string;
}

export type TripLifecycle = 'draft' | 'active' | 'completed' | 'cancelled';

/** A multi-car road trip toward a shared destination. */
export interface Trip {
  id: string;
  name: string;
  inviteCode: string;
  destination: TripDestination;
  route?: RouteSummary;
  createdByVehicleId: string;
  createdAt: string;
  updatedAt: string;
  lifecycle: TripLifecycle;
}

/** Live connectivity of a convoy vehicle. */
export type VehicleConnectionState = 'online' | 'offline' | 'stale';

/**
 * Motion / convoy-relative behavior for alerts and map cues.
 * Speeding, lagging, prolonged stop, or normal cruise.
 */
export type VehicleMotionState =
  | 'cruising'
  | 'speeding'
  | 'lagging'
  | 'stopped';

/** Hands-free group voice conference participation for a vehicle. */
export type ConferenceCallState =
  | 'idle'
  | 'connecting'
  | 'connected'
  | 'muted'
  | 'reconnecting'
  | 'disconnected';

/** A vehicle (car) participating in the convoy. */
export interface ConvoyVehicle {
  id: string;
  tripId: string;
  displayName: string;
  isLead: boolean;
  connectionState: VehicleConnectionState;
  motionState: VehicleMotionState;
  conferenceCallState: ConferenceCallState;
  lastTelemetryAt?: string;
}

/** A single telemetry sample from a convoy vehicle. */
export interface TelemetryPoint {
  vehicleId: string;
  tripId: string;
  recordedAt: string;
  coordinate: GeoPoint;
  speedMetersPerSecond: number;
  headingDegrees?: number;
  accuracyMeters?: number;
}

export type AlertKind =
  | 'speeding'
  | 'lagging'
  | 'prolonged_stop'
  | 'lost_connectivity'
  | 'stale_telemetry';

export type AlertSeverity = 'info' | 'warning' | 'critical';

/** Automated convoy alert derived from telemetry or connection state. */
export interface AlertEvent {
  id: string;
  tripId: string;
  vehicleId: string;
  kind: AlertKind;
  severity: AlertSeverity;
  message: string;
  createdAt: string;
  resolvedAt?: string;
}

/**
 * Aggregate live status for an active trip room:
 * vehicles, latest alerts, and shared conference call state.
 */
export interface ConvoyStatus {
  tripId: string;
  vehicles: ConvoyVehicle[];
  activeAlerts: AlertEvent[];
  conferenceCallState: ConferenceCallState;
  updatedAt: string;
}

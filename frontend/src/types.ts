export type CustomFieldValue = string | number | boolean | null | undefined;

export interface AuthUser {
  username: string;
  role: string;
}

export interface UserAccount extends AuthUser {
  id: number;
  is_active: boolean;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface Datacenter {
  id: number;
  name: string;
  address: string;
  description?: string;
  width: number;
  height: number;
}

export interface Rack {
  id: number;
  name: string;
  datacenter_id: number;
  x_coord: number;
  y_coord: number;
  height_u: number;
}

export interface Device {
  id: number;
  name: string;
  description?: string;
  vendor_model?: string;
  rack_id: number;
  start_u: number;
  u_height: number;
  ip_addresses?: string;
  management_ip?: string;
  management_link?: string;
  network_ports?: string;
  owner?: string;
  installation_date?: string | null;
  custom_values?: Record<string, CustomFieldValue>;
  status: 'Online' | 'Offline' | 'Unknown';
  last_checked?: string;
}

export interface DeviceFormState {
  name: string;
  description: string;
  vendor_model: string;
  start_u: number;
  u_height: number;
  ip_addresses: string;
  management_ip: string;
  management_link: string;
  owner: string;
  network_ports: string;
  installation_date: string;
  custom_values: Record<string, CustomFieldValue>;
  [key: string]: string | number | Record<string, CustomFieldValue> | undefined;
}

export interface DeviceField {
  id: number;
  name: string;
  label: string;
  field_type: string; // 'text' | 'number' | 'date' | 'url'
  required: boolean;
  is_custom: boolean;
  is_active: boolean;
}

export interface DatacenterWithRacks extends Datacenter {
  racks: RackWithDevices[];
}

export interface RackWithDevices extends Rack {
  devices: Device[];
}

export interface SystemConfig {
  id: number;
  check_interval_seconds: number;
  retention_days: number;
}

export interface StatusHistory {
  id: number;
  device_id: number;
  status: 'Online' | 'Offline';
  timestamp: string;
}

export interface ActivityLog {
  id: number;
  username: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface ImportRackCandidate {
  name: string;
  x_coord: number;
  y_coord: number;
  height_u: number;
}

export interface ImportDeviceCandidate {
  name: string;
  rack_name: string;
  start_u: number;
  u_height: number;
  description?: string;
  vendor_model?: string;
  ip_addresses?: string;
  management_ip?: string;
  management_link?: string;
  network_ports?: string;
  owner?: string;
  installation_date?: string | null;
  custom_values?: Record<string, CustomFieldValue>;
}

export interface ImportAnalysis {
  valid: boolean;
  errors?: string[];
  racks: ImportRackCandidate[];
  devices: ImportDeviceCandidate[];
}

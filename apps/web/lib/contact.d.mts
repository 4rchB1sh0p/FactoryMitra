export declare const MACHINE_BANDS: string[];
export declare function validateContact(input: Record<string, unknown>): {
  ok: boolean;
  errors: Record<string, string>;
  value: Record<string, string>;
};

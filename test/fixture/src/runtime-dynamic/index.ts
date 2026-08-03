export const loadDynamicTs = (): Promise<typeof import("./test.ts")> => import("./test.ts");

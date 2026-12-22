// three needs this class to open a scene and the phone's engine lacks it. It only tidies up things never
// disposed, and useModel disposes its own, so an empty one is enough.
const scope = globalThis as { FinalizationRegistry?: unknown };
scope.FinalizationRegistry ??= class { register() {} unregister() { return false; } };

export {};

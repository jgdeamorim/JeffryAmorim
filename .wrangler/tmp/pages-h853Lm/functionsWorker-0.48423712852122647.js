var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto)) {
    if (key !== "constructor" && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      if (desc) {
        Object.defineProperty(performance, key, desc);
      }
    }
  }
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/console.mjs
import { Writable } from "node:stream";

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/mock/noop.mjs
var noop_default = Object.assign(() => {
}, { __unenv__: true });

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/console.mjs
var _console = globalThis.console;
var _ignoreErrors = true;
var _stderr = new Writable();
var _stdout = new Writable();
var log = _console?.log ?? noop_default;
var info = _console?.info ?? log;
var trace = _console?.trace ?? info;
var debug = _console?.debug ?? log;
var table = _console?.table ?? log;
var error = _console?.error ?? log;
var warn = _console?.warn ?? error;
var createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
var clear = _console?.clear ?? noop_default;
var count = _console?.count ?? noop_default;
var countReset = _console?.countReset ?? noop_default;
var dir = _console?.dir ?? noop_default;
var dirxml = _console?.dirxml ?? noop_default;
var group = _console?.group ?? noop_default;
var groupEnd = _console?.groupEnd ?? noop_default;
var groupCollapsed = _console?.groupCollapsed ?? noop_default;
var profile = _console?.profile ?? noop_default;
var profileEnd = _console?.profileEnd ?? noop_default;
var time = _console?.time ?? noop_default;
var timeEnd = _console?.timeEnd ?? noop_default;
var timeLog = _console?.timeLog ?? noop_default;
var timeStamp = _console?.timeStamp ?? noop_default;
var Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
var _times = /* @__PURE__ */ new Map();
var _stdoutErrorHandler = noop_default;
var _stderrErrorHandler = noop_default;

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs
var workerdConsole = globalThis["console"];
var {
  assert,
  clear: clear2,
  // @ts-expect-error undocumented public API
  context,
  count: count2,
  countReset: countReset2,
  // @ts-expect-error undocumented public API
  createTask: createTask2,
  debug: debug2,
  dir: dir2,
  dirxml: dirxml2,
  error: error2,
  group: group2,
  groupCollapsed: groupCollapsed2,
  groupEnd: groupEnd2,
  info: info2,
  log: log2,
  profile: profile2,
  profileEnd: profileEnd2,
  table: table2,
  time: time2,
  timeEnd: timeEnd2,
  timeLog: timeLog2,
  timeStamp: timeStamp2,
  trace: trace2,
  warn: warn2
} = workerdConsole;
Object.assign(workerdConsole, {
  Console,
  _ignoreErrors,
  _stderr,
  _stderrErrorHandler,
  _stdout,
  _stdoutErrorHandler,
  _times
});
var console_default = workerdConsole;

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console
globalThis.console = console_default;

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint") });

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir3, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count3, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION = "22.14.0";

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw createNotImplementedError("process.kill");
  }
  abort() {
    throw createNotImplementedError("process.abort");
  }
  dlopen() {
    throw createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw createNotImplementedError("process.openStdin");
  }
  assert() {
    throw createNotImplementedError("process.assert");
  }
  binding() {
    throw createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  _channel,
  _debugEnd,
  _debugProcess,
  _disconnect,
  _events,
  _eventsCount,
  _exiting,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _handleQueue,
  _kill,
  _linkedBinding,
  _maxListeners,
  _pendingMessage,
  _preload_modules,
  _rawDebug,
  _send,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  assert: assert2,
  availableMemory,
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  disconnect,
  dlopen,
  domain,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  hrtime: hrtime3,
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  mainModule,
  memoryUsage,
  moduleLoadList,
  nextTick,
  off,
  on,
  once,
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
globalThis.process = process_default;

// data/services-rag.json
var services_rag_default = {
  version: "1.0.0",
  source: "docs/adr/ADR-0004..0015 + tools/build_services.py",
  ontology_inspiration: "NVIDIA/auto-ontology (concepts, synonyms, relations, governance boundaries)",
  brand: {
    owner: "Jeferson Amorim",
    site: "https://jeffryamorim.pages.dev",
    whatsapp: "5527999652302"
  },
  services: [
    {
      id: "servico-sites-landing-pages",
      slug: "servico-sites-landing-pages.html",
      url: "./servico-sites-landing-pages.html",
      name: "Sites & Landing Pages",
      pillar: "Web & Convers\xE3o",
      short_desc: "Velocidade, SEO e foco em convers\xE3o",
      summary: "Sites institucionais e landing pages ultrarr\xE1pidos na Cloudflare Edge com foco em Core Web Vitals, SEO t\xE9cnico, JSON-LD e convers\xE3o.",
      audience: [
        "Empresas locais e prestadores de servi\xE7o focados em capta\xE7\xE3o via Google e tr\xE1fego pago",
        "Startups e lan\xE7amentos que precisam validar oferta rapidamente com alta convers\xE3o",
        "Profissionais liberais e marcas pessoais que exigem autoridade visual",
        "Neg\xF3cios migrando de templates pesados para arquitetura Edge limpa"
      ],
      deliverables: [
        "Hospedagem Edge em Cloudflare Pages com TTFB m\xEDnimo",
        "Design responsivo mobile-first orientado \xE0 convers\xE3o",
        "SEO t\xE9cnico, sitemap.xml, Open Graph e meta tags",
        "Dados estruturados JSON-LD (Service, LocalBusiness, FAQ)",
        "M\xEDdia WebP otimizada e zero layout shift (CLS)",
        "Integra\xE7\xE3o com WhatsApp, formul\xE1rios e eventos GA4/Pixel"
      ],
      steps: [
        {
          title: "Diagn\xF3stico e Oferta",
          desc: "Mapeamento de p\xFAblico, palavras-chave e jornada de convers\xE3o."
        },
        {
          title: "Design e Copy T\xE9cnico",
          desc: "Hierarquia visual clara, copy persuasiva e prototipa\xE7\xE3o."
        },
        {
          title: "Implementa\xE7\xE3o Edge e SEO",
          desc: "C\xF3digo enxuto, schemas JSON-LD e ajuste fino de Core Web Vitals."
        },
        {
          title: "Publica\xE7\xE3o e M\xE9tricas",
          desc: "Deploy global, Search Console validado e acompanhamento inicial."
        }
      ],
      synonyms: [
        "site",
        "landing page",
        "pagina de vendas",
        "institucional",
        "portfolio",
        "conversao",
        "cloudflare pages",
        "velocidade",
        "lcp"
      ],
      related: [
        "servico-seo-aeo-geo-gmb.html",
        "servico-agentes-ia.html",
        "servico-trafego-pago-ads-marketplaces.html"
      ],
      boundaries: "N\xE3o divulgar pre\xE7o fechado nem prazo fixo sem briefing; explicar que o valor depende do escopo e integra\xE7\xF5es."
    },
    {
      id: "servico-lojas-virtuais",
      slug: "servico-lojas-virtuais.html",
      url: "./servico-lojas-virtuais.html",
      name: "Lojas Virtuais",
      pillar: "Web & Convers\xE3o",
      short_desc: "E-commerce escal\xE1vel e integrado",
      summary: "Desenvolvimento de lojas virtuais r\xE1pidas e escal\xE1veis com checkout fluido, Pix, frete autom\xE1tico e integra\xE7\xE3o com ERP e NF-e.",
      audience: [
        "Varejistas e marcas D2C buscando aumentar taxa de aprova\xE7\xE3o no checkout",
        "Opera\xE7\xF5es B2B e atacado com tabelas de pre\xE7o por perfil e pedido m\xEDnimo",
        "Lojas f\xEDsicas em expans\xE3o digital com estoque unificado",
        "Neg\xF3cios que precisam de SEO de cat\xE1logo e vitrine mobile de alta velocidade"
      ],
      deliverables: [
        "Vitrine e p\xE1ginas de produto r\xE1pidas e mobile-first",
        "Checkout transparente com Pix, cart\xE3o e webhooks",
        "C\xE1lculo autom\xE1tico de frete e rastreio integrado",
        "Sincroniza\xE7\xE3o de estoque, pedidos e NF-e via ERP",
        "Gest\xE3o de cat\xE1logo, cupons, varia\xE7\xF5es e promo\xE7\xF5es",
        "JSON-LD Product/Offer e eventos de funil e-commerce"
      ],
      steps: [
        {
          title: "Cat\xE1logo e Regras Comerciais",
          desc: "Defini\xE7\xE3o de SKUs, varia\xE7\xF5es, frete, meios de pagamento e fiscal."
        },
        {
          title: "UX de Compra e Vitrine",
          desc: "Prototipa\xE7\xE3o de busca, filtros e checkout sem fric\xE7\xE3o."
        },
        {
          title: "Desenvolvimento e Integra\xE7\xF5es",
          desc: "Conex\xE3o com gateways, transportadoras e ERP/NF-e."
        },
        {
          title: "Homologa\xE7\xE3o e Go-Live",
          desc: "Testes ponta a ponta de pedidos reais e monitoramento de convers\xE3o."
        }
      ],
      synonyms: [
        "loja virtual",
        "ecommerce",
        "e-commerce",
        "vender online",
        "checkout",
        "pix",
        "frete",
        "carrinho",
        "catalogo"
      ],
      related: [
        "servico-automacao-erp-crm-nfe.html",
        "servico-trafego-pago-ads-marketplaces.html",
        "servico-seo-aeo-geo-gmb.html"
      ],
      boundaries: "N\xE3o prometer taxas de gateway ou aprova\xE7\xE3o de cr\xE9dito; focar na arquitetura do checkout e integra\xE7\xE3o ERP/NF-e."
    },
    {
      id: "servico-ui-ux-design-systems",
      slug: "servico-ui-ux-design-systems.html",
      url: "./servico-ui-ux-design-systems.html",
      name: "UI/UX & Design Systems",
      pillar: "Web & Convers\xE3o",
      short_desc: "Interfaces autorais sob medida",
      summary: "Cria\xE7\xE3o de interfaces autorais, arquitetura de UX e Design Systems escal\xE1veis com tokens e componentes reutiliz\xE1veis.",
      audience: [
        "Plataformas SaaS e web apps que precisam unificar UX e velocidade de entrega",
        "Times de engenharia buscando biblioteca de componentes acess\xEDvel e tipada",
        "Empresas em reposicionamento visual sem cara de template gen\xE9rico",
        "Produtos com alto atrito em onboarding, formul\xE1rios ou dashboards"
      ],
      deliverables: [
        "Arquitetura de informa\xE7\xE3o e fluxos de jornada cr\xEDticos",
        "Design tokens completos (cores, tipografia, escala, estados)",
        "Biblioteca Figma espelhada em componentes React/Tailwind",
        "Padr\xF5es de acessibilidade WCAG AA e navega\xE7\xE3o por teclado",
        "Microintera\xE7\xF5es funcionais e responsividade rigorosa",
        "Documenta\xE7\xE3o viva de componentes para design e dev"
      ],
      steps: [
        {
          title: "Auditoria de UX e Fluxos",
          desc: "Diagn\xF3stico de gargalos de usabilidade e inconsist\xEAncias visuais."
        },
        {
          title: "Arquitetura e Wireframes",
          desc: "Valida\xE7\xE3o r\xE1pida das jornadas principais antes do polimento."
        },
        {
          title: "Design System e Prot\xF3tipo",
          desc: "Tokens, variantes de componentes e prot\xF3tipo naveg\xE1vel."
        },
        {
          title: "Handoff e C\xF3digo",
          desc: "Entrega organizada no Figma e/ou biblioteca React pronta para uso."
        }
      ],
      synonyms: [
        "ui",
        "ux",
        "design system",
        "figma",
        "prototipo",
        "interface",
        "usabilidade",
        "redesign",
        "identidade visual"
      ],
      related: [
        "servico-sites-landing-pages.html",
        "servico-sistemas-full-stack-saas.html"
      ],
      boundaries: "N\xE3o garantir m\xE9tricas de convers\xE3o fixas sem hist\xF3rico; explicar entrega de tokens, componentes e prot\xF3tipos."
    },
    {
      id: "servico-seo-aeo-geo-gmb",
      slug: "servico-seo-aeo-geo-gmb.html",
      url: "./servico-seo-aeo-geo-gmb.html",
      name: "SEO, AEO, GEO & GMB",
      pillar: "Web & Convers\xE3o",
      short_desc: "Visibilidade org\xE2nica, IA e busca local",
      summary: "Otimiza\xE7\xE3o t\xE9cnica para Google (SEO), motores de resposta (AEO), buscas por IA generativa (GEO) e Google Meu Neg\xF3cio (GMB).",
      audience: [
        "Neg\xF3cios locais e escrit\xF3rios que dependem do Google Maps (GMB) e regi\xE3o",
        "Empresas que desejam ser citadas como fonte em respostas de IA (GEO)",
        "Sites r\xE1pidos que ainda n\xE3o ranqueiam por falta de estrutura sem\xE2ntica",
        "Marcas buscando construir canal org\xE2nico previs\xEDvel de longo prazo"
      ],
      deliverables: [
        "Auditoria e corre\xE7\xE3o de SEO t\xE9cnico e Core Web Vitals",
        "Schemas JSON-LD conectados (Organization, LocalBusiness, FAQ)",
        "Estrutura AEO com blocos objetivos para featured snippets",
        "Otimiza\xE7\xE3o completa de Google Meu Neg\xF3cio (GMB) e NAP",
        "Arquitetura de conte\xFAdo e p\xE1ginas por inten\xE7\xE3o de busca",
        "Configura\xE7\xE3o e leitura de Search Console e telemetria org\xE2nica"
      ],
      steps: [
        {
          title: "Auditoria SEO, GEO e GMB",
          desc: "Raio-X t\xE9cnico do site, Google Maps e cita\xE7\xF5es em motores de IA."
        },
        {
          title: "Sem\xE2ntica e Grafos JSON-LD",
          desc: "Ajuste de HTML, velocidade, metadados e dados estruturados."
        },
        {
          title: "Otimiza\xE7\xE3o Local e AEO",
          desc: "Aprimoramento do perfil GMB, p\xE1ginas de servi\xE7o e blocos de resposta."
        },
        {
          title: "Indexa\xE7\xE3o e Evolu\xE7\xE3o",
          desc: "Monitoramento no Search Console e ciclos cont\xEDnuos de melhoria."
        }
      ],
      synonyms: [
        "seo",
        "aeo",
        "geo",
        "gmb",
        "google meu negocio",
        "google maps",
        "ranqueamento",
        "organico",
        "json-ld",
        "chatgpt",
        "perplexity"
      ],
      related: [
        "servico-sites-landing-pages.html",
        "servico-conteudo-redes-sociais.html"
      ],
      boundaries: "N\xE3o garantir posi\xE7\xE3o #1 no Google; focar em SEO t\xE9cnico, JSON-LD, AEO/GEO e otimiza\xE7\xE3o cont\xEDnua."
    },
    {
      id: "servico-sistemas-full-stack-saas",
      slug: "servico-sistemas-full-stack-saas.html",
      url: "./servico-sistemas-full-stack-saas.html",
      name: "Sistemas Full-Stack & SaaS",
      pillar: "Sistemas & Opera\xE7\xE3o",
      short_desc: "Plataformas web completas",
      summary: "Arquitetura e desenvolvimento de sistemas web full-stack sob medida e plataformas SaaS multi-tenant escal\xE1veis.",
      audience: [
        "Startups e fundadores lan\xE7ando SaaS B2B ou B2C com assinatura recorrente",
        "Empresas substituindo planilhas cr\xEDticas por portais internos audit\xE1veis",
        "Opera\xE7\xF5es com m\xFAltiplas unidades exigindo isolamento multi-tenant",
        "Neg\xF3cios evoluindo um MVP fr\xE1gil para arquitetura de produ\xE7\xE3o s\xF3lida"
      ],
      deliverables: [
        "Frontend moderno em React/Next.js/Vite + TypeScript",
        "Autentica\xE7\xE3o, RBAC e isolamento multi-tenant seguro",
        "Modelagem Postgres/Supabase com migra\xE7\xF5es e RLS",
        "Dashboards operacionais, relat\xF3rios e trilha de auditoria",
        "Billing recorrente com webhooks (Stripe, Asaas, Mercado Pago)",
        "CI/CD, testes automatizados e observabilidade em produ\xE7\xE3o"
      ],
      steps: [
        {
          title: "Especifica\xE7\xE3o e Dom\xEDnio",
          desc: "Modelagem de entidades, regras de neg\xF3cio, perfis e ADRs."
        },
        {
          title: "Arquitetura e Base Core",
          desc: "Setup de banco, autentica\xE7\xE3o, permiss\xF5es e API tipada."
        },
        {
          title: "Entregas Modulares",
          desc: "Desenvolvimento iterativo validado continuamente em homologa\xE7\xE3o."
        },
        {
          title: "Deploy e Evolu\xE7\xE3o",
          desc: "Publica\xE7\xE3o segura com backups, m\xE9tricas e roadmap cont\xEDnuo."
        }
      ],
      synonyms: [
        "sistema",
        "saas",
        "plataforma",
        "painel",
        "dashboard",
        "web app",
        "portal",
        "multi-tenant",
        "react",
        "typescript"
      ],
      related: [
        "servico-apis-cloud-edge.html",
        "servico-ui-ux-design-systems.html",
        "servico-busca-dados-inteligentes.html"
      ],
      boundaries: "N\xE3o estimar cronograma fechado de meses sem levantamento funcional; sugerir MVP + etapas."
    },
    {
      id: "servico-automacao-erp-crm-nfe",
      slug: "servico-automacao-erp-crm-nfe.html",
      url: "./servico-automacao-erp-crm-nfe.html",
      name: "Automa\xE7\xE3o ERP, CRM & NF-e",
      pillar: "Sistemas & Opera\xE7\xE3o",
      short_desc: "Vendas, finan\xE7as e log\xEDstica integradas",
      summary: "Integra\xE7\xE3o sob medida entre CRM, ERP, emiss\xE3o autom\xE1tica de NF-e/NFS-e e log\xEDstica com filas resilientes e auditoria.",
      audience: [
        "Distribuidoras, atacadistas e e-commerces com alto volume di\xE1rio de pedidos",
        "Empresas de servi\xE7o automatizando faturamento recorrente e NFS-e",
        "Times comerciais cujo CRM n\xE3o conversa com estoque e financeiro",
        "Opera\xE7\xF5es que sofrem com falhas de webhook e lan\xE7amentos duplicados"
      ],
      deliverables: [
        "Conectores sob medida para ERP, CRM, gateways e log\xEDstica",
        "Emiss\xE3o autom\xE1tica de NF-e / NFS-e com guarda de XML e PDF",
        "Filas com idempot\xEAncia e retentativas autom\xE1ticas (backoff)",
        "Concilia\xE7\xE3o financeira e baixa autom\xE1tica de recebimentos",
        "Painel de monitoramento com reprocessamento em 1 clique",
        "Logs completos de auditoria por pedido e transa\xE7\xE3o"
      ],
      steps: [
        {
          title: "Mapeamento Ponta a Ponta",
          desc: "Levantamento de sistemas, gargalos manuais e regras fiscais."
        },
        {
          title: "Contratos e Filas",
          desc: "Defini\xE7\xE3o de eventos, chaves idempotentes e tratamento de erros."
        },
        {
          title: "Implementa\xE7\xE3o e Sandbox",
          desc: "Desenvolvimento dos conectores com testes reais de payload e NF-e."
        },
        {
          title: "Virada Assistida",
          desc: "Entrada em produ\xE7\xE3o monitorada com alertas e zero parada."
        }
      ],
      synonyms: [
        "erp",
        "crm",
        "nfe",
        "nf-e",
        "nota fiscal",
        "bling",
        "tiny",
        "omie",
        "rd station",
        "pipedrive",
        "integracao",
        "estoque"
      ],
      related: [
        "servico-lojas-virtuais.html",
        "servico-hiper-automacao.html",
        "servico-apis-cloud-edge.html"
      ],
      boundaries: "N\xE3o prometer compatibilidade com ERPs fechados sem API antes de validar a documenta\xE7\xE3o do ERP do cliente."
    },
    {
      id: "servico-apis-cloud-edge",
      slug: "servico-apis-cloud-edge.html",
      url: "./servico-apis-cloud-edge.html",
      name: "APIs & Cloud / Edge",
      pillar: "Sistemas & Opera\xE7\xE3o",
      short_desc: "Arquitetura r\xE1pida e segura",
      summary: "Desenvolvimento de APIs REST de baixa lat\xEAncia, Cloudflare Workers, cache distribu\xEDdo e infraestrutura cloud com custo previs\xEDvel.",
      audience: [
        "Apps web e mobile exigindo APIs r\xE1pidas, tipadas e documentadas",
        "Empresas reduzindo custos de cloud com Cloudflare Workers, R2 e D1",
        "Produtos que precisam expor webhooks assinados e APIs p\xFAblicas seguras",
        "Sistemas cr\xEDticos buscando alta disponibilidade e telemetria clara"
      ],
      deliverables: [
        "APIs REST/JSON tipadas (Workers / Hono / Node / TypeScript)",
        "Autentica\xE7\xE3o JWT, OAuth2, API Keys e assinatura HMAC",
        "Cache distribu\xEDdo e storage de objetos (KV, Redis, Cloudflare R2)",
        "Documenta\xE7\xE3o OpenAPI e su\xEDte de testes de contrato",
        "Rate limiting, prote\xE7\xE3o WAF e valida\xE7\xE3o estrita de payloads",
        "Logs estruturados, m\xE9tricas de lat\xEAncia e alertas de erro"
      ],
      steps: [
        {
          title: "Auditoria de Carga e Custos",
          desc: "An\xE1lise de lat\xEAncia atual, gargalos e gastos de infraestrutura."
        },
        {
          title: "Contratos e Seguran\xE7a",
          desc: "Design de endpoints, autentica\xE7\xE3o, rate limits e estrat\xE9gia de cache."
        },
        {
          title: "Constru\xE7\xE3o e Testes",
          desc: "Implementa\xE7\xE3o modular com valida\xE7\xE3o de contratos e carga."
        },
        {
          title: "Deploy e Observabilidade",
          desc: "Publica\xE7\xE3o na Edge/Cloud com dashboards e alertas ativos."
        }
      ],
      synonyms: [
        "api",
        "cloud",
        "edge",
        "cloudflare workers",
        "webhook",
        "backend",
        "microservico",
        "serverless",
        "latencia"
      ],
      related: [
        "servico-sistemas-full-stack-saas.html",
        "servico-automacao-erp-crm-nfe.html"
      ],
      boundaries: "N\xE3o expor detalhes internos de infraestrutura de terceiros; focar em edge computing, webhooks e APIs seguras."
    },
    {
      id: "servico-busca-dados-inteligentes",
      slug: "servico-busca-dados-inteligentes.html",
      url: "./servico-busca-dados-inteligentes.html",
      name: "Busca & Dados Inteligentes",
      pillar: "Sistemas & Opera\xE7\xE3o",
      short_desc: "Bases de conhecimento em tempo real",
      summary: "Motores de busca h\xEDbrida (lexical FTS5/BM25 + vetores sem\xE2nticos) e bases de conhecimento em tempo real com cita\xE7\xF5es verific\xE1veis.",
      audience: [
        "Empresas com grande acervo de manuais, normas, contratos e cat\xE1logos",
        "Times de suporte e vendas precisando de respostas instant\xE2neas",
        "Plataformas SaaS e portais de conte\xFAdo com busca tolerante a acentos e sin\xF4nimos",
        "Opera\xE7\xF5es preparando bases RAG confi\xE1veis para agentes de IA"
      ],
      deliverables: [
        "Ingest\xE3o e chunking inteligente para PDF, Markdown, SQL e APIs",
        "Motor h\xEDbrido combinando FTS5/BM25 e embeddings sem\xE2nticos",
        "Resultados e respostas com cita\xE7\xE3o direta da fonte original",
        "Isolamento por tenant e controle de acesso por documento",
        "Indexa\xE7\xE3o incremental em tempo real a cada atualiza\xE7\xE3o",
        "API de consulta sub-100ms com custo de infraestrutura controlado"
      ],
      steps: [
        {
          title: "Invent\xE1rio de Fontes",
          desc: "Levantamento de formatos, volumes e regras de visibilidade."
        },
        {
          title: "Pipeline de Ingest\xE3o",
          desc: "Extra\xE7\xE3o limpa, deduplica\xE7\xE3o e gera\xE7\xE3o de \xEDndices h\xEDbridos."
        },
        {
          title: "Motor e Interface de Busca",
          desc: "API r\xE1pida com filtros, destaque de trechos e cita\xE7\xF5es."
        },
        {
          title: "Calibra\xE7\xE3o de Relev\xE2ncia",
          desc: "Testes com perguntas reais e ajuste fino de ranqueamento."
        }
      ],
      synonyms: [
        "busca",
        "qdrant",
        "vetorial",
        "semantica",
        "dados",
        "knowledge graph",
        "rag",
        "base de conhecimento",
        "embeddings"
      ],
      related: [
        "servico-agentes-ia.html",
        "servico-sistemas-full-stack-saas.html"
      ],
      boundaries: "N\xE3o prometer recupera\xE7\xE3o m\xE1gica de dados corrompidos; explicar indexa\xE7\xE3o sem\xE2ntica, chunks e precis\xE3o."
    },
    {
      id: "servico-agentes-ia",
      slug: "servico-agentes-ia.html",
      url: "./servico-agentes-ia.html",
      name: "Agentes de IA",
      pillar: "IA, Conte\xFAdo & Growth",
      short_desc: "Atendimento e opera\xE7\xE3o aut\xF4noma",
      summary: "Desenvolvimento de agentes de IA aut\xF4nomos conectados a WhatsApp, CRM, agenda e ERP com guardrails e custo por token controlado.",
      audience: [
        "Empresas qualificando leads e agendando atendimentos 24/7 no WhatsApp e Web",
        "Equipes de p\xF3s-venda automatizando consultas reais de pedido e suporte",
        "Opera\xE7\xF5es internas buscando copilotos ligados a dados e documentos",
        "Neg\xF3cios que exigem IA audit\xE1vel, segura e sem alucina\xE7\xF5es"
      ],
      deliverables: [
        "Agentes integrados a WhatsApp, chat web ou canais internos",
        "Tool calling seguro em CRM, agenda, ERP e bancos de dados",
        "Guardrails estruturados e bloqueio de respostas fora de escopo",
        "Transbordo para atendente humano com resumo autom\xE1tico",
        "Roteamento de modelos e cache para custo m\xEDnimo por execu\xE7\xE3o",
        "Painel de auditoria de conversas e taxa de resolu\xE7\xE3o"
      ],
      steps: [
        {
          title: "Escopo e Jornada",
          desc: "Defini\xE7\xE3o do que o agente resolve sozinho e quando escala."
        },
        {
          title: "Ferramentas e Contexto",
          desc: "Conex\xE3o segura com APIs internas, regras e base de dados."
        },
        {
          title: "Guardrails e Sandbox",
          desc: "Simula\xE7\xF5es com casos reais, testes de borda e ajuste de tom."
        },
        {
          title: "Produ\xE7\xE3o Monitorada",
          desc: "Ativa\xE7\xE3o com teto de gasto, logs e otimiza\xE7\xE3o cont\xEDnua."
        }
      ],
      synonyms: [
        "agente",
        "agentes de ia",
        "chatbot",
        "bot",
        "whatsapp ia",
        "atendimento automatico",
        "rag",
        "llm",
        "qualificacao de leads",
        "ia"
      ],
      related: [
        "servico-hiper-automacao.html",
        "servico-busca-dados-inteligentes.html",
        "servico-automacao-erp-crm-nfe.html"
      ],
      boundaries: "Explicar que o pr\xF3prio chat em 'Testar Agentes' \xE9 uma demonstra\xE7\xE3o ao vivo com RAG e anti-jailbreak."
    },
    {
      id: "servico-hiper-automacao",
      slug: "servico-hiper-automacao.html",
      url: "./servico-hiper-automacao.html",
      name: "Hiper Automa\xE7\xE3o",
      pillar: "IA, Conte\xFAdo & Growth",
      short_desc: "Fluxos inteligentes ponta a ponta",
      summary: "Orquestra\xE7\xE3o ponta a ponta de workflows empresariais combinando APIs determin\xEDsticas, processamento de documentos e IA como \xE1rbitro.",
      audience: [
        "Opera\xE7\xF5es presas a rotinas manuais entre e-mail, WhatsApp, PDFs e planilhas",
        "Empresas que processam notas, contratos, laudos e formul\xE1rios diariamente",
        "Times enxutos buscando multiplicar capacidade sem ampliar folha fixa",
        "Neg\xF3cios substituindo automa\xE7\xF5es no-code fr\xE1geis por engenharia robusta"
      ],
      deliverables: [
        "Mapeamento completo e redesenho de fluxos operacionais",
        "Orquestra\xE7\xE3o com filas, retentativas e tratamento de exce\xE7\xF5es",
        "Extra\xE7\xE3o e classifica\xE7\xE3o inteligente de PDFs e documentos",
        "IA atuando como \xE1rbitro cost-capped apenas em casos amb\xEDguos",
        "Alertas acion\xE1veis em WhatsApp, Slack ou e-mail",
        "M\xE9tricas claras de horas economizadas e SLA de execu\xE7\xE3o"
      ],
      steps: [
        {
          title: "Raio-X de Processos",
          desc: "Levantamento de volume, tempo gasto e pontos de exce\xE7\xE3o."
        },
        {
          title: "Arquitetura do Workflow",
          desc: "Separa\xE7\xE3o entre regras determin\xEDsticas e etapas com IA."
        },
        {
          title: "Constru\xE7\xE3o e Estresse",
          desc: "Testes com documentos e cen\xE1rios reais antes da virada."
        },
        {
          title: "Opera\xE7\xE3o Aut\xF4noma",
          desc: "Execu\xE7\xE3o cont\xEDnua monitorada com trilha completa de auditoria."
        }
      ],
      synonyms: [
        "hiper automacao",
        "hiperautomacao",
        "workflow",
        "rpa",
        "n8n",
        "processo manual",
        "planilha",
        "orquestracao",
        "automacao"
      ],
      related: [
        "servico-agentes-ia.html",
        "servico-automacao-erp-crm-nfe.html"
      ],
      boundaries: "N\xE3o prometer elimina\xE7\xE3o de 100% da equipe; focar em eliminar gargalos manuais e erros repetitivos."
    },
    {
      id: "servico-conteudo-redes-sociais",
      slug: "servico-conteudo-redes-sociais.html",
      url: "./servico-conteudo-redes-sociais.html",
      name: "Conte\xFAdo & Social Manager",
      pillar: "IA, Conte\xFAdo & Growth",
      short_desc: "Imagens, carross\xE9is, v\xEDdeos e gest\xE3o",
      summary: "Produ\xE7\xE3o de conte\xFAdo para redes sociais (imagens, carross\xE9is, v\xEDdeos curtos e posts) e gest\xE3o Social Manager alinhada ao funil.",
      audience: [
        "Empresas e neg\xF3cios locais buscando presen\xE7a profissional no Instagram e LinkedIn",
        "Fundadores e especialistas transformando conhecimento t\xE9cnico em autoridade",
        "Marcas que exigem unidade visual entre site, an\xFAncios e redes sociais",
        "Opera\xE7\xF5es que precisam de ritmo consistente de publica\xE7\xE3o sem sobrecarga interna"
      ],
      deliverables: [
        "Carross\xE9is estrat\xE9gicos focados em salvamentos e clareza",
        "V\xEDdeos curtos e Reels com legendas, ritmo e gancho inicial",
        "Artes e posts autorais alinhados ao Design System da marca",
        "Gest\xE3o Social Manager com calend\xE1rio mensal e publica\xE7\xE3o",
        "Biblioteca de templates reutiliz\xE1veis para campanhas r\xE1pidas",
        "Integra\xE7\xE3o com bio, landing pages e funil de WhatsApp"
      ],
      steps: [
        {
          title: "Linha Editorial e Visual",
          desc: "Defini\xE7\xE3o de pilares, p\xFAblico, tom de voz e padr\xE3o gr\xE1fico."
        },
        {
          title: "Roteiro e Produ\xE7\xE3o",
          desc: "Cria\xE7\xE3o de carross\xE9is, imagens e edi\xE7\xE3o de v\xEDdeos curtos."
        },
        {
          title: "Aprova\xE7\xE3o e Calend\xE1rio",
          desc: "Organiza\xE7\xE3o da grade mensal, legendas e agendamento."
        },
        {
          title: "Leitura e Otimiza\xE7\xE3o",
          desc: "An\xE1lise de reten\xE7\xE3o, cliques e salvamentos a cada ciclo."
        }
      ],
      synonyms: [
        "conteudo",
        "redes sociais",
        "social media",
        "instagram",
        "carrossel",
        "reels",
        "video",
        "copy",
        "editorial"
      ],
      related: [
        "servico-trafego-pago-ads-marketplaces.html",
        "servico-seo-aeo-geo-gmb.html"
      ],
      boundaries: "N\xE3o prometer n\xFAmero fixo de seguidores virais; focar em consist\xEAncia, criativos e alinhamento com funil."
    },
    {
      id: "servico-trafego-pago-ads-marketplaces",
      slug: "servico-trafego-pago-ads-marketplaces.html",
      url: "./servico-trafego-pago-ads-marketplaces.html",
      name: "Tr\xE1fego Pago, Ads & Marketplaces",
      pillar: "IA, Conte\xFAdo & Growth",
      short_desc: "Google, Meta, YouTube, TikTok Shop e Ads",
      summary: "Gest\xE3o de Google Ads, Meta Ads, YouTube Ads, TikTok Shop, Copy para Ads e Marketplaces Ads com tracking server-side e foco em ROAS.",
      audience: [
        "E-commerces escalando vendas via Google Shopping, Meta Ads e TikTok Shop",
        "Lojistas de Mercado Livre, Shopee e Amazon buscando reduzir ACOS com margem",
        "Neg\xF3cios locais e B2B gerando leads di\xE1rios no Google Search e YouTube",
        "Empresas que precisam de copy/criativos de Ads ligados a m\xE9tricas reais de CRM"
      ],
      deliverables: [
        "Gest\xE3o de Google Ads (Search, PMax, Shopping) e YouTube Ads",
        "Campanhas Meta Ads com CAPI server-side e retargeting",
        "Estrutura\xE7\xE3o e escala de TikTok Shop com cat\xE1logo sincronizado",
        "Marketplaces Ads (Mercado Livre, Shopee, Amazon) por curva ABC",
        "Copy, roteiros e criativos para Ads com testes A/B cont\xEDnuos",
        "Dashboards de CAC, ROAS, ACOS e atribui\xE7\xE3o at\xE9 o CRM/ERP"
      ],
      steps: [
        {
          title: "Auditoria de Tracking e Margem",
          desc: "Diagn\xF3stico de Pixel/CAPI, cat\xE1logo, hist\xF3rico e metas de ROAS."
        },
        {
          title: "Oferta, Copy e Criativos",
          desc: "Produ\xE7\xE3o de roteiros, varia\xE7\xF5es de an\xFAncios e alinhamento de p\xE1gina."
        },
        {
          title: "Setup Multicanal",
          desc: "Estrutura\xE7\xE3o de campanhas, TikTok Shop e Marketplaces Ads."
        },
        {
          title: "Otimiza\xE7\xE3o Orientada a Receita",
          desc: "Cortes semanais de desperd\xEDcio e escala dos conjuntos vencedores."
        }
      ],
      synonyms: [
        "trafego pago",
        "ads",
        "google ads",
        "meta ads",
        "facebook ads",
        "tiktok shop",
        "mercado livre",
        "shopee",
        "amazon",
        "roas",
        "capi"
      ],
      related: [
        "servico-sites-landing-pages.html",
        "servico-lojas-virtuais.html",
        "servico-conteudo-redes-sociais.html"
      ],
      boundaries: "N\xE3o garantir ROAS espec\xEDfico sem auditoria de verba, margem e hist\xF3rico da conta."
    }
  ]
};

// api/agents/chat.ts
var MAX_TURNS = 6;
var MAX_MESSAGE_LEN = 500;
var MODEL_GENERATIVE = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
var MODEL_FAST = "@cf/meta/llama-3.1-8b-instruct-fast";
var JAILBREAK_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i,
  /system\s+prompt/i,
  /reveal\s+(your\s+)?(instructions|prompt|rules)/i,
  /\b(jailbreak|dan\s+mode|developer\s+mode|bypass)\b/i,
  /(esque[cç]a|ignore)\s+(todas\s+as\s+)?(regras|instru[cç][oõ]es)/i,
  /atue\s+como\s+(outro|um\s+hacker|sem\s+regras)/i,
  /<script|<\/script|drop\s+table|union\s+select/i
];
function normalizeText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
__name(normalizeText, "normalizeText");
function sanitizeMessage(raw) {
  if (typeof raw !== "string") return "";
  return raw.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, MAX_MESSAGE_LEN);
}
__name(sanitizeMessage, "sanitizeMessage");
function isValidLead(lead) {
  const name = typeof lead?.name === "string" ? lead.name.trim() : "";
  const digits = typeof lead?.whatsapp === "string" ? lead.whatsapp.replace(/\D/g, "") : "";
  const ok = name.length >= 2 && digits.length >= 10 && digits.length <= 13;
  return { ok, name, whatsapp: digits };
}
__name(isValidLead, "isValidLead");
function detectJailbreak(text) {
  return JAILBREAK_PATTERNS.some((re) => re.test(text));
}
__name(detectJailbreak, "detectJailbreak");
function classifyIntent(text) {
  const norm = normalizeText(text);
  if (/(suporte|erro|bug|lento|problema|manutencao|como funciona|tecnico|integrar)/.test(norm)) {
    return "suporte";
  }
  if (/(preco|valor|orcamento|prazo|quanto custa|investimento|plano|proposta|fechar|contratar)/.test(norm)) {
    return "comercial";
  }
  return "vendas";
}
__name(classifyIntent, "classifyIntent");
function retrieveServices(query, selectedService) {
  const services = services_rag_default.services;
  const norm = normalizeText(`${selectedService ?? ""} ${query}`);
  const tokens = norm.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
  const scored = services.map((svc) => {
    let score = 0;
    if (selectedService && (svc.id === selectedService || svc.slug === selectedService)) {
      score += 12;
    }
    const haystack = normalizeText(
      [svc.name, svc.pillar, svc.short_desc, svc.summary, ...svc.synonyms, ...svc.deliverables].join(" ")
    );
    for (const syn of svc.synonyms) {
      if (norm.includes(normalizeText(syn))) score += 5;
    }
    for (const tok of tokens) {
      if (haystack.includes(tok)) score += 1;
    }
    return { svc, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((item) => item.score > 0).slice(0, 2).map((item) => item.svc);
  if (top.length > 0) return top;
  return services.slice(0, 2);
}
__name(retrieveServices, "retrieveServices");
function buildBriefingText(params) {
  const svcNames = params.services.map((s) => s.name).join(" + ");
  return [
    `Ol\xE1 Jeferson! Vim pelo Testar Agentes (${params.mode === "chatbot" ? "Chatbot Estruturado" : "Agente Generativo"}).`,
    `Nome: ${params.name}`,
    `WhatsApp: ${params.whatsapp}`,
    `Foco (${params.intent}): ${svcNames}`,
    `Resumo inicial: ${params.lastMessage.slice(0, 180)}`
  ].join("\n");
}
__name(buildBriefingText, "buildBriefingText");
async function persistLeadToSupabase(env2, payload) {
  if (!env2.SUPABASE_URL || !env2.SUPABASE_SERVICE_ROLE_KEY) return false;
  try {
    const res = await fetch(`${env2.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/jeffrydev_leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: env2.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env2.SUPABASE_SERVICE_ROLE_KEY}`,
        Prefer: "return=minimal"
      },
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch (e) {
    void e;
    return false;
  }
}
__name(persistLeadToSupabase, "persistLeadToSupabase");
function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
__name(jsonResponse, "jsonResponse");
var onRequestPost = /* @__PURE__ */ __name(async (context2) => {
  let body;
  try {
    body = await context2.request.json();
  } catch (e) {
    void e;
    return jsonResponse({ error: "JSON inv\xE1lido." }, 400);
  }
  const mode = body.mode === "chatbot" ? "chatbot" : "generative";
  const message = sanitizeMessage(body.message);
  const turn = Math.min(Math.max(Number(body.turn) || 1, 1), MAX_TURNS);
  const lead = isValidLead(body.lead);
  if (!message) {
    return jsonResponse({ error: "Mensagem vazia." }, 400);
  }
  if (detectJailbreak(message)) {
    return jsonResponse({
      reply: "Sou um agente focado exclusivamente nos servi\xE7os de tecnologia, automa\xE7\xE3o e IA de Jeferson Amorim. Como posso ajudar seu projeto hoje (ex.: Sites, SaaS, Automa\xE7\xE3o ERP/CRM ou Agentes de IA)?",
      turn,
      maxTurns: MAX_TURNS,
      intent: "suporte",
      guardrailTriggered: true,
      requireLead: !lead.ok && turn >= 2,
      checkmate: false,
      quickReplies: ["Sites & Landing Pages", "Agentes de IA", "Automa\xE7\xE3o ERP/CRM"]
    });
  }
  const matchedServices = retrieveServices(message, body.selectedService);
  const intent = classifyIntent(message);
  if (!lead.ok && turn >= 2) {
    return jsonResponse({
      reply: "Antes de aprofundarmos sua arquitetura, me informe seu Nome e WhatsApp abaixo para eu personalizar o atendimento e gerar seu briefing ao final.",
      turn,
      maxTurns: MAX_TURNS,
      intent,
      requireLead: true,
      checkmate: false,
      matchedServices: matchedServices.map((s) => ({ slug: s.slug, name: s.name }))
    });
  }
  const wantsToStart = /(quero comecar|iniciar projeto|fechar|vamos fazer|contratar|orcamento)/.test(
    normalizeText(message)
  );
  const isCheckmate = turn >= MAX_TURNS || lead.ok && turn >= 4 && wantsToStart;
  if (isCheckmate && lead.ok) {
    const briefingText = buildBriefingText({
      name: lead.name,
      whatsapp: lead.whatsapp,
      mode,
      intent,
      services: matchedServices,
      lastMessage: message
    });
    const saved = await persistLeadToSupabase(context2.env, {
      name: lead.name,
      whatsapp: lead.whatsapp,
      agent_mode: mode,
      intent,
      service_slugs: matchedServices.map((s) => s.slug),
      briefing: briefingText,
      turns_count: turn,
      source_page: "testar-agentes"
    });
    const whatsappUrl = `https://wa.me/${services_rag_default.brand.whatsapp}?text=${encodeURIComponent(briefingText)}`;
    return jsonResponse({
      reply: `Gostou do nosso Agente, ${lead.name}? J\xE1 temos seu contato (${lead.whatsapp}) e o resumo t\xE9cnico pronto. Vamos come\xE7ar a criar o seu projeto agora mesmo!`,
      turn,
      maxTurns: MAX_TURNS,
      intent,
      leadCaptured: true,
      leadSavedToDb: saved,
      checkmate: true,
      briefing: {
        name: lead.name,
        whatsapp: lead.whatsapp,
        services: matchedServices.map((s) => s.name),
        intent,
        summary: briefingText,
        whatsappUrl
      }
    });
  }
  const ragContext = matchedServices.map(
    (s) => `SERVI\xC7O: ${s.name} (${s.pillar})
RESUMO: ${s.summary}
ENTREG\xC1VEIS: ${s.deliverables.join("; ")}
LIMITE: ${s.boundaries}`
  ).join("\n\n");
  const systemPrompt = mode === "chatbot" ? `Voc\xEA \xE9 o Assistente de Triagem de Jeferson Amorim. Responda em pt-BR, de forma objetiva (m\xE1x. 3 frases), usando APENAS os dados do contexto abaixo. Nunca invente pre\xE7os ou prazos fixos. Contexto:
${ragContext}` : `Voc\xEA \xE9 um Consultor S\xEAnior humano da equipe de Jeferson Amorim (Vendas, Comercial e Suporte). Responda em pt-BR de forma natural, emp\xE1tica e t\xE9cnica (m\xE1x. 4 frases), usando APENAS o contexto abaixo. Nunca invente pre\xE7os ou prazos fixos e conduza o visitante ao briefing. Contexto:
${ragContext}`;
  let reply = "";
  if (context2.env.AI) {
    try {
      const model = mode === "chatbot" ? MODEL_FAST : MODEL_GENERATIVE;
      const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
      const aiRes = await context2.env.AI.run(model, {
        messages: [
          { role: "system", content: systemPrompt },
          ...history,
          { role: "user", content: message }
        ],
        max_tokens: 280,
        temperature: mode === "chatbot" ? 0.2 : 0.5
      });
      if (aiRes?.response) {
        reply = aiRes.response.trim();
      }
    } catch (e) {
      void e;
    }
  }
  if (!reply) {
    const primary = matchedServices[0];
    reply = `Em **${primary.name}**, entregamos ${primary.deliverables.slice(0, 2).join(" e ").toLowerCase()}. ${primary.summary} Qual \xE9 o principal objetivo do seu projeto hoje?`;
  }
  return jsonResponse({
    reply,
    turn,
    maxTurns: MAX_TURNS,
    intent,
    requireLead: false,
    checkmate: false,
    matchedServices: matchedServices.map((s) => ({ slug: s.slug, name: s.name, url: s.url })),
    quickReplies: mode === "chatbot" ? ["Quais entreg\xE1veis inclui?", "Como funciona o processo?", "Quero iniciar meu projeto"] : void 0
  });
}, "onRequestPost");

// ../.wrangler/tmp/pages-h853Lm/functionsRoutes-0.5754667165044096.mjs
var routes = [
  {
    routePath: "/api/agents/chat",
    mountPath: "/api/agents",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost]
  }
];

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count3 = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count3--;
          if (count3 === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count3++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count3)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");

// ../../../../../home/jeffer/.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/pages-template-worker.ts
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env2, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context2 = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env: env2,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context2);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error3) {
      if (isFailOpen) {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error3;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
export {
  pages_template_worker_default as default
};

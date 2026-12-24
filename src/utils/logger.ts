const LOG_LEVEL_RANK = {
	debug: 0,
	log: 1,
	warn: 2,
	error: 3,
	silent: 4,
} as const;

export type LogLevel = keyof typeof LOG_LEVEL_RANK;

const DEFAULT_LOG_LEVEL: LogLevel = import.meta.env.DEV ? "debug" : "error";

const isLogLevel = (value: unknown): value is LogLevel =>
	typeof value === "string" && Object.hasOwn(LOG_LEVEL_RANK, value);

const configuredLevel: unknown = import.meta.env.PUBLIC_LOG_LEVEL;
const activeLevel: LogLevel = isLogLevel(configuredLevel) ? configuredLevel : DEFAULT_LOG_LEVEL;

const shouldLog = (level: LogLevel) => LOG_LEVEL_RANK[level] >= LOG_LEVEL_RANK[activeLevel];

const format = (area: string, message: string) => `[${area}] ${message}`;

/** Tagged console logger; the level comes from PUBLIC_LOG_LEVEL. Never log tokens or personal data. */
export const Logger = {
	debug: (area: string, message: string, details?: unknown) => {
		if (shouldLog("debug")) console.debug(format(area, message), details ?? "");
	},
	error: (area: string, message: string, details?: unknown) => {
		if (shouldLog("error")) console.error(format(area, message), details ?? "");
	},
	log: (area: string, message: string, details?: unknown) => {
		if (shouldLog("log")) console.log(format(area, message), details ?? "");
	},
	warn: (area: string, message: string, details?: unknown) => {
		if (shouldLog("warn")) console.warn(format(area, message), details ?? "");
	},
};

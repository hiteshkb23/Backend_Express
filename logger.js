import {createLogger, format, transports} from "winston";
const {combine, timestamp, json, colorize} = format;

// Custom format for console logging with colors
const consoleLogFormat = format.combine(
  format.colorize(),
  format.printf(({ level, message, timestamp }) => {
    return `${level}: ${message}`;
  })
);

// Create a Winston logger
const logger = createLogger({
  level: "info", //can be warn , error etc
  format: combine(colorize(), timestamp(), json()),
  transports: [
    new transports.Console({
      format: consoleLogFormat,
    }),
    new transports.File({ filename: "app.log" }),
  ],
});

export default logger;

/*
here
createLogger: The main function used to instantiate a new logger.
format: An object containing various formatting functions for log messages.
transports: An object containing different output destinations for logs, such as Console and File.

The format functions imported include:
combine: Merges multiple formats into one.
timestamp: Adds a timestamp to each log entry.
json: Formats log messages as JSON.
colorize: Adds color to the log levels for better readability in the console.

then
format.combine(): Groups the two following formats ,format.colorize(): Applies colors to the log levels .
format.printf(): Creates a custom log string

then
we create the main configuration object for the logger
level: This sets the minimum log level that will be recorded.
format: This defines the default format for all transports
transports: This is an array of transport objects, each specifying a different destination for the logs.
new transports.Console(): This transport sends logs to the standard console.
new transports.File(): This transport writes logs to a file named app.log
*/
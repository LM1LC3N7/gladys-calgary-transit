# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [0.1.9] - 2026-12-31

### Fixed

- During an outage of Calgary Transit, the last departures and line statuses stayed on screen as if they
  were current, and the configuration page said "connected". After about 3 minutes (three failed reads
  in a row at least), a stop now shows 999 and "No data right now", the lines `Unknown`, and the
  configuration page says so, until the next good read.
- "Departure approaching" could announce, once the source was back, a bus already gone, or a threshold
  crossed up to 15 minutes earlier. A bus that left during the failure is no longer announced, and after
  5 minutes without a good read the thresholds crossed meanwhile are dropped.
- An empty answer of the alerts feed read as every line back to normal, and started "Line status
  changed" twice for a line still disrupted. It is now a failed read.
- A stop number missing from the stop list, a typing mistake for instance, left its device empty: only the
  dashboard card said why. The device now shows 999 and "Unknown stop: check its number", and the scene
  action "Read the next departures" returns that text and empty numbers instead of failing.

## [0.1.8] - 2026-12-31

### Fixed

- The lines and directions given with a stop, by the stop search and in the suggestions, could be missing
  or incomplete next to a busy stop, for instance at 5148 (NB Centre ST S @ 4 AV S): Transitous also
  answered for the stops around it, whose departures filled the list. Only the stop itself is asked now,
  and once more when a busy stop drawn at the very same point still fills the answer (4545, 4587, 5796,
  8418). The departure times of your devices come from the real time and do not change.
- A stop Calgary Transit no longer serves said "No upcoming departure". The device, the dashboard card
  and the scene action now say "Stop no longer served" (« Arrêt plus desservi »), and the stop search and
  the nearby stops leave it out. Your device and its number stay, and it works again by itself if the
  stop is served again. The 7 stops concerned: 2116, 2385, 2386, 2387, 2388, 2547 and 2548.
- When Transitous does not know one of the platforms of a stop, the departures of the others are shown
  instead of an error for the whole stop. When it knows none, the departures are said to be unavailable.

### Changed

- The stop list is up to date (timetable until 2027-03-14): 98 more stops. Every stop keeps its number:
  your devices stay as they are.

## [0.1.7] - 2026-12-31

### Fixed

- "Departure approaching" trigger: it fires once per departure and threshold. It could start a scene several
  times for one bus:
  - in real time, when the estimate went back and forth around the threshold (6, 5, 6, 5 minutes).
- The same trigger: a bus missing from one refresh, just when it crosses the threshold, now fires at
  the next one.

### Security

- `ws` 8.23.4 in the lock (GHSA-rx28-c24h-x234, memory exhaustion through retained buffers;
  dependency of the integration SDK).

## [0.1.6] - 2026-12-10

### Fixed

- Line status widget: the title showed "[object Object]".

## [0.1.5] - 2026-12-08

### Changed

- Cover: the official logo of Calgary Transit (with its trademark notice)

## [0.1.4] - 2026-12-03

### Security

- `ws` 8.23.1 in the lock (GHSA-37g9-w4hg-h9qr, memory exhaustion from unbounded pong replies; dependency of the integration SDK).

## [0.1.3] - 2026-11-24

### Changed

- Integration SDK 0.16 (no change for the devices).
- Declared for Canada only (`countries: ["CA"]`): the Gladys catalog of an
  instance located elsewhere no longer lists it in its browse views (the
  search still finds it). Requires Gladys 5.3.0 or later.

## [0.1.2] - 2026-10-13

### Changed

- Shared tooling of the LM1LC3N7 Gladys integrations: CI on Node 22 and 24 with `npm audit`, Release workflow driven by this changelog, GitHub Releases from its sections, grouped Dependabot updates.
- Gladys integration SDK 0.15: poll-frequency and batch validation of the discovered devices, state heartbeat, the SDK fake Gladys for the tests.

## [0.1.1] - 2026-10-11

### Fixed

- A trip on a detour, which the real-time feed lists twice, shows once on
  the board, with its route.
- The real-time requests accept any content type: some servers refuse a
  strict protobuf one.

## [0.1.0] - 2026-10-11

### Added

- First version, derived from gladys-ttc (TTC Toronto).
- Next departures of every Calgary Transit stop, buses and CTrain, in real
  time, without any key or account (Calgary Transit GTFS-Realtime).
- Status of the CTrain Red and Blue lines, from the Calgary Transit service
  alerts (closures disrupt; detours and other notices do not).
- The closest stops suggested from the house location.
- Stop search by name or number, in the stop list shipped with the image.
- Dashboard widgets, scene triggers and scene actions (Gladys 5.1.0+).

[Unreleased]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.9...HEAD
[0.1.9]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.8...v0.1.9
[0.1.8]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.7...v0.1.8
[0.1.7]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.6...v0.1.7
[0.1.6]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.5...v0.1.6
[0.1.5]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.4...v0.1.5
[0.1.4]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/LM1LC3N7/gladys-calgary-transit/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/LM1LC3N7/gladys-calgary-transit/releases/tag/v0.1.0

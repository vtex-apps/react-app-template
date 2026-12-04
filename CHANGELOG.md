# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial release.

### Security
- Pin vulnerable transitive dependencies so the template lockfiles resolve the patched versions from VSC-1411174.

### Fixed
- Restore the `uuid/v4` entrypoint on uuid 11.1.1 so deep imports keep working.
- Pin `node-releases` to 2.0.44 so `vtex link` installs on builder-hub (Node 16); 2.0.45+ requires Node >=18.

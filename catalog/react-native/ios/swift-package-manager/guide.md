# Swift Package Manager in new React Native projects

## iOS dependencies · React Native 0.89

React Native 0.89 uses Swift Package Manager by default for new apps created with the Community CLI on macOS.

New projects can still select CocoaPods with the `--skip-spm` option to `init`.

Existing apps stay on CocoaPods until the project runs `react-native spm add --deintegrate`.

The release schedule distinguishes the branch cut on November 2 from the stable release on December 9, 2026.

[React Native 0.89 release notes](https://reactnative.dev/blog/2026/12/09/react-native-0.89)

[React Native release schedule and support levels](https://reactnative.dev/releases/overview)

## Official updates

- 2026-12-09 · [React Native 0.89](https://reactnative.dev/blog/2026/12/09/react-native-0.89) · Stable — New apps created with the Community CLI on macOS default to Swift Package Manager.

## Explore this guide

[Changes](swift-package-manager-changes.md) · [Official sources](swift-package-manager-sources.md) · [Documentary evidence](swift-package-manager-verification.md) · [History](swift-package-manager-history.md)

[Related guide · Expo](../../../expo/sdk/react-native-target/guide.md)

[Browse this area](../README.md)

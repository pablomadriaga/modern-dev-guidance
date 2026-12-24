# Documentary evidence · Recorded compiler check

Windows, OpenJDK 21.0.10+-14961533-b1163.108 bundled with Android Studio, 2026-12-12. From the example root with an empty output directory named `out`, compile [TargetApi.java](../../../../examples/jdk/release/TargetApi.java) twice.

```sh
javac --release 8 -d out examples/jdk/release/TargetApi.java
javac --release 9 -d out examples/jdk/release/TargetApi.java
```

The first command exited 1 with an unresolved `List.of(String)` method. The second exited 0. Runtime execution, third-party dependencies and Android builds remain untested in this check.

[Guide](guide.md)

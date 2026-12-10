import sqlite3
import unittest
from contextlib import closing


class ForeignKeys(unittest.TestCase):
    def test_valid_rows_and_orphans_on_both_settings(self):
        for enabled in (False, True):
            with self.subTest(enabled=enabled), closing(sqlite3.connect(":memory:")) as connection:
                setting = "ON" if enabled else "OFF"
                connection.execute(f"PRAGMA foreign_keys = {setting}")
                self.assertEqual(connection.execute("PRAGMA foreign_keys").fetchone(), (int(enabled),))
                connection.executescript("""
                    CREATE TABLE weather(city TEXT PRIMARY KEY);
                    CREATE TABLE forecast(city TEXT REFERENCES weather(city));
                    INSERT INTO weather VALUES ('cordoba');
                    INSERT INTO forecast VALUES ('cordoba');
                """)
                self.assertEqual(connection.execute("SELECT city FROM forecast").fetchall(), [("cordoba",)])
                if enabled:
                    with self.assertRaises(sqlite3.IntegrityError):
                        connection.execute("INSERT INTO forecast VALUES ('unknown')")
                    self.assertEqual(connection.execute("PRAGMA foreign_key_check").fetchall(), [])
                else:
                    connection.execute("INSERT INTO forecast VALUES ('unknown')")
                    self.assertEqual(len(connection.execute("PRAGMA foreign_key_check").fetchall()), 1)


if __name__ == "__main__":
    print(f"SQLite {sqlite3.sqlite_version}")
    unittest.main()

import pathlib
import sqlite3
import unittest

SCHEMA = pathlib.Path(__file__).resolve().parents[1] / "schema.sql"


class CreatorContractSchemaTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("PRAGMA foreign_keys = ON")
        self.db.executescript(SCHEMA.read_text(encoding="utf-8"))
        self.db.execute(
            "INSERT INTO users(id,username,display_name,password_salt,password_hash,role) VALUES(?,?,?,?,?,?)",
            ("user-1", "writer_one", "Writer One", "salt", "hash", "writer"),
        )
        self.db.execute(
            "INSERT INTO works(id,owner_id,title,category) VALUES(?,?,?,?)",
            ("work-1", "user-1", "Karya Uji", "Novel"),
        )

    def tearDown(self):
        self.db.close()

    def test_only_one_open_contract_per_work(self):
        insert = "INSERT INTO creator_contracts(id,creator_id,work_id,terms,status) VALUES(?,?,?,?,?)"
        self.db.execute(insert, ("contract-1", "user-1", "work-1", "Ketentuan", "pending"))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute(insert, ("contract-2", "user-1", "work-1", "Duplikat", "pending"))
        self.db.execute("UPDATE creator_contracts SET status='rejected' WHERE id='contract-1'")
        self.db.execute(insert, ("contract-3", "user-1", "work-1", "Pengajuan baru", "pending"))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM creator_contracts WHERE status IN ('pending','accepted') AND work_id='work-1'").fetchone()[0], 1)

    def test_coin_ledger_balance_and_duplicate_reward_protection(self):
        self.db.execute(
            "INSERT INTO creator_contracts(id,creator_id,work_id,terms,status,reward_coins) VALUES(?,?,?,?,?,?)",
            ("contract-coin", "user-1", "work-1", "Selesai", "completed", 250),
        )
        insert = "INSERT OR IGNORE INTO coin_ledger(id,user_id,amount,reason,reference_type,reference_id) VALUES(?,?,?,?,?,?)"
        self.db.execute(insert, ("coin-1", "user-1", 250, "Hadiah kontrak", "contract", "contract-coin"))
        result = self.db.execute(insert, ("coin-2", "user-1", 250, "Hadiah duplikat", "contract", "contract-coin"))
        self.assertEqual(result.rowcount, 0)
        self.assertEqual(self.db.execute("SELECT COALESCE(SUM(amount),0) FROM coin_ledger WHERE user_id=?", ("user-1",)).fetchone()[0], 250)
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO coin_ledger(id,user_id,amount,reason,reference_type,reference_id) VALUES(?,?,?,?,?,?)", ("coin-zero", "user-1", 0, "Tidak valid", "admin", "ref-zero"))

    def test_foreign_key_cleanup(self):
        self.db.execute(
            "INSERT INTO creator_contracts(id,creator_id,work_id,terms,status) VALUES(?,?,?,?,?)",
            ("contract-delete", "user-1", "work-1", "Ketentuan", "pending"),
        )
        self.db.execute("DELETE FROM users WHERE id='user-1'")
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM creator_contracts").fetchone()[0], 0)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM works").fetchone()[0], 0)


if __name__ == "__main__":
    unittest.main()

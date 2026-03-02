-- 建立安全報告資料表
CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL,
  description TEXT,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  risk_level TEXT NOT NULL, -- 'low', 'medium', 'high'
  location_name TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 插入範例資料
INSERT INTO reports (type, description, latitude, longitude, risk_level, location_name) 
VALUES ('安全疑慮', '該區域照明不良，請小心。', 25.0330, 121.5654, 'medium', '台北 101 附近');

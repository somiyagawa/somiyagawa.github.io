# Masri の読み込み

教材の追加は通常どおり extensions.js で両方の読み込み経路に反映し、app.js の restoreMasriData にも反映する。第443版までの旅行・訪問の詳細は series-lessons.js、タイトルは extensions.js で管理する。完全版を単独テストするときは extensions.js の前に series-lessons.js を読み込む。発音練習は sound-drills.js、会話課の補足問題は lesson-drills.js にあり、どちらも該当ページでのみ実行する。

quick-data.js は start-data.js の初期表示用の抜粋。元の start-data.js を変更した場合は、make-quick.cjs のある場所から node make-quick.cjs と教材の配信ディレクトリを指定して再生成する。入門のうち補足問題に依存しない課は launch.js の intro で判定する。新たに補足問題を追加した場合は対象課の依存関係も更新する。学習者の進捗、課番号、音声IDを維持する。

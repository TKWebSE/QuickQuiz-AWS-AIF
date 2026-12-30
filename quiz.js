window.quiz = {
  "id": "aws-aif",
  "title": "AWS認定 AIプラクティショナー",
  "color": "#9a4de3",
  "scope": {
    "version": "AIF-C01",
    "status": "2026-12-30確認・現行試験ガイドに基づく独自4択",
    "examMinutes": 90,
    "totalQuestions": 65,
    "scoredQuestions": 50,
    "unscoredQuestions": 15,
    "passingScaledScore": 700,
    "scaledScoreRange": [
      100,
      1000
    ],
    "domainWeights": [
      20,
      24,
      28,
      14,
      14
    ],
    "coverage": "初期問題集。複数選択や全試験範囲を網羅しない",
    "answerIndex": "zero-based integer"
  },
  "sources": [
    {
      "label": "公式試験ガイド（現行）",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html"
    },
    {
      "label": "公式試験と公式練習問題",
      "url": "https://aws.amazon.com/certification/certified-ai-practitioner/"
    },
    {
      "label": "AWS認定契約",
      "url": "https://aws.amazon.com/certification/certification-agreement/"
    }
  ],
  "questions": [
    {
      "id": "aws-aif-001",
      "subject": "AIとMLの基礎",
      "question": "過去の取引データに不正か正常かのラベルが付いている。不正取引を予測するモデルの学習方法は？",
      "choices": [
        "強化学習によるゲーム制御",
        "ラベルをすべて無視した集計",
        "教師あり学習の分類",
        "教師なし学習によるクラスタリングのみ"
      ],
      "answer": "教師あり学習の分類",
      "explanation": "正解ラベル付きデータからカテゴリを予測する分類モデルを学習する。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-002",
      "subject": "AIとMLの基礎",
      "question": "顧客の購買履歴から、事前ラベルがない状態で類似した顧客群を見つけたい。適切な手法は？",
      "choices": [
        "画像生成",
        "教師なし学習のクラスタリング",
        "教師あり回帰",
        "音声合成"
      ],
      "answer": "教師なし学習のクラスタリング",
      "explanation": "正解ラベルのないデータから類似したグループを発見するのがクラスタリング。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-003",
      "subject": "AIとMLの基礎",
      "question": "不正検知で実際の不正の見逃しを減らす。実際の陽性事例のうち、陽性と検出できた割合を評価する指標は？",
      "choices": [
        "平均絶対誤差（MAE）",
        "適合率（Precision）",
        "再現率（Recall）",
        "決定係数（R²）"
      ],
      "answer": "再現率（Recall）",
      "explanation": "再現率はTP/(TP+FN)で、実際の陽性を見逃さない性能を表す。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-004",
      "subject": "AIとMLの基礎",
      "question": "録音済みの日本語の会議音声をテキストへ変換したい。適切なAWS AIサービスは？",
      "choices": [
        "Amazon Translate",
        "Amazon Transcribe",
        "Amazon Rekognition",
        "Amazon Polly"
      ],
      "answer": "Amazon Transcribe",
      "explanation": "Transcribeは音声認識による文字起こしを提供する。Pollyはテキストから音声を生成する。",
      "source": "https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-005",
      "subject": "AIとMLの基礎",
      "question": "文字で書かれた案内文を音声に変換して読み上げたい。適切なAWSサービスは？",
      "choices": [
        "Amazon Comprehend",
        "Amazon Textract",
        "Amazon Polly",
        "Amazon Transcribe"
      ],
      "answer": "Amazon Polly",
      "explanation": "Pollyはテキストを音声へ変換するテキスト読み上げサービス。",
      "source": "https://docs.aws.amazon.com/polly/latest/dg/what-is.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-006",
      "subject": "AIとMLの基礎",
      "question": "学習用データの精度は非常に高いが未使用の検証データでは性能が低い。典型的に疑う現象は？",
      "choices": [
        "過学習",
        "データ暗号化",
        "推論レイテンシの削減",
        "正常な汎化性能の向上"
      ],
      "answer": "過学習",
      "explanation": "過学習は訓練データに適合しすぎて未知データへの汎化性能が低下する。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-007",
      "subject": "生成AIの基礎",
      "question": "生成AIモデルが一度のリクエストで処理する入力と出力の長さを管理する際、一般に使われる単位は？",
      "choices": [
        "GB月",
        "IAMロール数",
        "トークン",
        "可用性ゾーン"
      ],
      "answer": "トークン",
      "explanation": "トークンはモデルが処理する文字列の単位で、単語や部分語などに対応する。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-008",
      "subject": "生成AIの基礎",
      "question": "テキストや画像を使った複数種類の入力を処理できるモデルを何と呼ぶか？",
      "choices": [
        "マルチモーダルモデル",
        "ルーティングテーブル",
        "セキュリティグループ",
        "単一の数値回帰モデル"
      ],
      "answer": "マルチモーダルモデル",
      "explanation": "マルチモーダルモデルはテキスト、画像、音声など複数種類の情報を扱う。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-009",
      "subject": "生成AIの基礎",
      "question": "生成AIが根拠となる事実がないにもかかわらず、もっともらしい説明を生成した。この問題は？",
      "choices": [
        "ハルシネーション",
        "シャーディング",
        "キャッシュヒット",
        "暗号化"
      ],
      "answer": "ハルシネーション",
      "explanation": "ハルシネーションは事実と異なる内容をもっともらしく生成する現象。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-010",
      "subject": "生成AIの基礎",
      "question": "自社でGPUサーバーを管理せず、提供される複数の基盤モデルをAPIで選択・活用したい。適切なAWSサービスは？",
      "choices": [
        "Amazon Route 53",
        "AWS Organizations",
        "Amazon Bedrock",
        "Amazon EBS"
      ],
      "answer": "Amazon Bedrock",
      "explanation": "Bedrockはフルマネージドで各種基盤モデルのAPI利用や生成AIの構築機能を提供する。",
      "source": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-011",
      "subject": "生成AIの基礎",
      "question": "独自の機械学習モデルを学習・デプロイ・管理するためのマネージド基盤を検討している。適切なAWSサービスは？",
      "choices": [
        "AWS Certificate Manager",
        "Amazon S3 Glacier Deep Archive",
        "Amazon CloudFront",
        "Amazon SageMaker AI"
      ],
      "answer": "Amazon SageMaker AI",
      "explanation": "SageMaker AIは機械学習モデルの構築、学習、デプロイを支援する。",
      "source": "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-012",
      "subject": "生成AIの基礎",
      "question": "基盤モデル（foundation model）の代表的な特徴は？",
      "choices": [
        "必ず特定企業の単一タスクだけに使用できる",
        "大量のデータで事前学習され、多様な下流タスクに適応できる",
        "モデルが一切学習されていない",
        "出力が常に事実に一致する"
      ],
      "answer": "大量のデータで事前学習され、多様な下流タスクに適応できる",
      "explanation": "基盤モデルは広範なデータで学習され、プロンプトや追加学習などを通じて幅広い用途へ適応できる。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-013",
      "subject": "生成AIの基礎",
      "question": "目的に沿って必要な手順を計画し、許可したツールで作業し、結果を見て次の行動を選ぶ仕組みに当てはまる概念は？",
      "choices": [
        "固定ファイルの静的配信",
        "ネットワーク帯域制限",
        "単純なテーブル検索のみ",
        "AIエージェント"
      ],
      "answer": "AIエージェント",
      "explanation": "エージェントは目的達成に向けて推論・計画・ツール利用・観測に基づく行動を繰り返せる。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-014",
      "subject": "基盤モデルの応用",
      "question": "毎日更新される社内規定について、生成モデルが根拠文書に沿って回答できるようにしたい。モデル再学習を避ける適切な手法は？",
      "choices": [
        "RAG（検索拡張生成）",
        "回答時に検索結果を一切使わない",
        "学習データを毎日すべて再学習",
        "温度を最大値にする"
      ],
      "answer": "RAG（検索拡張生成）",
      "explanation": "RAGは関連情報を検索してプロンプトに追加し、最新の知識を利用した生成を支援する。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-015",
      "subject": "基盤モデルの応用",
      "question": "Amazon Bedrockで独自文書を検索し、関連情報をモデルの回答に活用するマネージド機能は？",
      "choices": [
        "Knowledge Bases for Amazon Bedrock",
        "AWS Budgets",
        "Amazon Route 53",
        "Amazon EFS Backup"
      ],
      "answer": "Knowledge Bases for Amazon Bedrock",
      "explanation": "Bedrock Knowledge Basesはデータソースの取り込みやベクトル検索を通じてRAGを構成できる。",
      "source": "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-016",
      "subject": "基盤モデルの応用",
      "question": "分類結果の書式を安定させるため、正しい入力と出力の組を数個示してモデルへ依頼した。これは何か？",
      "choices": [
        "教師なしクラスタリング",
        "Zero-shotプロンプティング",
        "Few-shotプロンプティング",
        "GPUの物理交換"
      ],
      "answer": "Few-shotプロンプティング",
      "explanation": "Few-shotプロンプティングは少数の例を入力し、モデルの応答を誘導する。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-017",
      "subject": "基盤モデルの応用",
      "question": "生成モデルで同じ指示に対し、多様で創造的な候補を得たい。一般に調整を検討する生成パラメータは？",
      "choices": [
        "temperatureを高くする",
        "IAMユーザーを追加する",
        "可用性ゾーンを減らす",
        "temperatureを必ず最低値にする"
      ],
      "answer": "temperatureを高くする",
      "explanation": "temperatureが高いほど一般にサンプリングのランダム性が増える。モデルによって挙動や設定範囲は異なる。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-018",
      "subject": "基盤モデルの応用",
      "question": "少数の例だけを渡すのではなく、専用データを使用して事前学習済みモデルのパラメータを用途に合わせて追加学習したい。何と呼ぶか？",
      "choices": [
        "RAGで検索結果を入力するだけ",
        "ファインチューニング",
        "推論温度の設定",
        "ゼロショット推論"
      ],
      "answer": "ファインチューニング",
      "explanation": "ファインチューニングでは学習済みモデルの重みなどを追加学習で適応させる。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-019",
      "subject": "基盤モデルの応用",
      "question": "Bedrockアプリで生成出力の特定禁止トピックや機密情報の検出・フィルタリングを設定したい。どの機能が適切か？",
      "choices": [
        "AWS Cost Explorer",
        "Amazon Bedrock Guardrails",
        "AWS Direct Connect",
        "Amazon S3 Inventory"
      ],
      "answer": "Amazon Bedrock Guardrails",
      "explanation": "Guardrailsで入出力にポリシーを適用できる。完全な防御を保証するものではない。",
      "source": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-020",
      "subject": "基盤モデルの応用",
      "question": "生成AIで文書を要約する機能を評価する際、単に文章の流暢さだけでなく重視すべき評価は？",
      "choices": [
        "必ず長文を出力すること",
        "暗号鍵の名前だけ",
        "リクエストの送信元IPだけ",
        "原文の主要情報と事実が保持されていること"
      ],
      "answer": "原文の主要情報と事実が保持されていること",
      "explanation": "要約では忠実性・主要情報の保持と簡潔性を確認する。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-021",
      "subject": "基盤モデルの応用",
      "question": "生成AIアプリの出力について、複数の基盤モデルを代表タスクと評価指標で比較したい。最初に行うべきことは？",
      "choices": [
        "モデル名の長さで比較する",
        "代表的な評価データセットと評価基準を定める",
        "最も大きなモデルを無条件に採用する",
        "評価データをすべて削除する"
      ],
      "answer": "代表的な評価データセットと評価基準を定める",
      "explanation": "同一条件の代表データとタスクに適した尺度を用いることで、性能の比較ができる。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-022",
      "subject": "責任あるAI",
      "question": "融資申請を支援するMLモデルで、特定属性のグループだけ誤判定率が高いことが判明した。まず取り組むべきことは？",
      "choices": [
        "全体の正解率だけ報告する",
        "差がないと決めつける",
        "監査のための記録を削除する",
        "グループ別の性能・学習データの偏りを評価し改善する"
      ],
      "answer": "グループ別の性能・学習データの偏りを評価し改善する",
      "explanation": "公平性は全体指標だけでは確認できない。対象グループ別評価とバイアス分析が必要。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-023",
      "subject": "責任あるAI",
      "question": "医療など影響の大きい判断を支援するAIの出力に対して適切な運用は？",
      "choices": [
        "根拠を確認せず利用者に事実と断言する",
        "問題報告の手段を廃止する",
        "AIの出力を常に無審査で自動確定する",
        "専門家が最終判断し、必要に応じてAI出力を検証・修正する"
      ],
      "answer": "専門家が最終判断し、必要に応じてAI出力を検証・修正する",
      "explanation": "高い影響を伴う判断では人の監督・異議申立て・検証可能性などが重要。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-024",
      "subject": "責任あるAI",
      "question": "モデルの想定用途、評価結果、既知の制約を利用者に伝える文書は何と呼ぶか？",
      "choices": [
        "VPCルートテーブル",
        "APIキー",
        "請求書",
        "モデルカード"
      ],
      "answer": "モデルカード",
      "explanation": "モデルカードによってモデルの情報や限界、評価条件を伝え、透明性を高めることができる。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-025",
      "subject": "責任あるAI",
      "question": "画像認識モデルで、モデル判断にどの画像領域が影響したか説明する。これは主にどの責任あるAIの概念か？",
      "choices": [
        "負荷分散",
        "課金最適化",
        "データの重複排除",
        "説明可能性"
      ],
      "answer": "説明可能性",
      "explanation": "説明可能性は予測・判断の要因を人が理解できるようにする考え方。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-026",
      "subject": "セキュリティ・コンプライアンス・ガバナンス",
      "question": "生成AIアプリの実行ロールに、必要なBedrockモデル呼び出しのみを許可する。これはどのセキュリティ原則か？",
      "choices": [
        "すべてのユーザーへの管理者権限付与",
        "アクセス拒否設定の廃止",
        "最小権限",
        "すべてのログの削除"
      ],
      "answer": "最小権限",
      "explanation": "最小権限は必要な操作・リソースに権限を限定し、不正利用の影響を抑える。",
      "source": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-027",
      "subject": "セキュリティ・コンプライアンス・ガバナンス",
      "question": "AWSアカウント内で誰がいつAPIを呼び出したのか、監査ログを確認したい。対象イベントの記録に使うサービスは？",
      "choices": [
        "AWS CloudTrail",
        "Amazon Transcribe",
        "Amazon CloudFront",
        "Amazon Polly"
      ],
      "answer": "AWS CloudTrail",
      "explanation": "CloudTrailはAWS API操作などのアクティビティ記録による監査を支援する。",
      "source": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-028",
      "subject": "セキュリティ・コンプライアンス・ガバナンス",
      "question": "S3バケットに保存された機密情報を検出し、リスクを把握したい。機密データ検出に適したサービスは？",
      "choices": [
        "AWS Global Accelerator",
        "Amazon Macie",
        "Amazon Translate",
        "Amazon Route 53"
      ],
      "answer": "Amazon Macie",
      "explanation": "Macieは機械学習とパターンマッチングを利用してS3の機密データ検出を支援する。",
      "source": "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-aif-029",
      "subject": "セキュリティ・コンプライアンス・ガバナンス",
      "question": "Amazon BedrockのAPIへプライベートVPCからパブリックインターネットを経由せずアクセスしたい。適切なAWS機能は？",
      "choices": [
        "AWS PrivateLinkを用いるインターフェイスVPCエンドポイント",
        "全VPCリソースへのパブリックIP付与",
        "ルートユーザーでの常時接続",
        "アクセスキーの公開"
      ],
      "answer": "AWS PrivateLinkを用いるインターフェイスVPCエンドポイント",
      "explanation": "Bedrock対応のインターフェイスエンドポイントでPrivateLink経由のアクセスを構成できる。",
      "source": "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
      "questionType": "original",
      "kind": "original"
    }
  ]
};

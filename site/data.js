var DATA={
ai:{
 tag:'I build systems that learn and decide.',hint:'Move your cursor through it',projects:'AI projects',
 about:'Right now I’m interning as an AI/ML engineer, building a container terminal automation system with event-driven microservices on Kafka and Redis, and ML-based decision engines.',
 projects_list:[
 {slug:'atwarehouse',name:'ATWarehouse',desc:'An AI-powered warehouse management system that brings inventory and operations into one place.',tags:['AI','Warehouse management','Kafka','Docker'],
  sum:'Runs fully offline on one machine with Docker Compose. Built for small warehouses under 5,000 sq ft that store boxes and pallets, with no internet needed at runtime.',
  status:'Infrastructure, tallying and validation, space management and truck loading are done. The computer vision phase is deferred.',
  layers:[['Clients',['Postman|32-request demo collection']],['Services',['Tallying|port 8001','Space management|port 8002','Truck loading|port 8003']],['Event bus',['Kafka and ZooKeeper|24 topics']],['Data',['PostgreSQL','TimescaleDB','Redis','MinIO']],['Monitoring',['Prometheus','Grafana','Kafka UI','PgAdmin']]],
  stats:[['3','services built'],['14','database tables'],['24','Kafka topics'],['32','demo requests']],shots:['Docker Compose services running','Kafka UI with topics','Event Ingestion Swagger UI','Decision Engine Swagger UI']},
 {slug:'healthbridge',name:'HealthBridge',desc:'A disease-awareness chatbot that answers from a trusted knowledge base using retrieval-augmented generation.',tags:['FastAPI','Streamlit','Qdrant','Gemini','Docker'],
  sum:'Answers questions from a knowledge base of 11 disease guides using retrieval-augmented generation. This is my B.Tech final project.',
  status:'Working locally in Docker. Cloud deployment is planned.',
  layers:[['Interface',['Streamlit frontend']],['API',['FastAPI backend|POST /ask, GET /health']],['Retrieval',['MiniLM embeddings|384 dimensions','Qdrant|about 231 chunks']],['Generation',['Google Gemini']]],
  stats:[['11','disease documents'],['231','indexed chunks'],['4','chunks per question']],shots:['Chat screenshot','Docker containers running','API docs page']},
 {slug:'mql5-docs',name:'MQL5 docs assistant',desc:'A local RAG agent that answers MQL5 questions from the documentation, running on my own GPU.',tags:['Transformers','ChromaDB','Streamlit','WSL2'],
  sum:'Answers MQL5 programming questions from the official documentation, running entirely on my own laptop GPU.',
  status:'Working end to end.',
  layers:[['Interface',['Streamlit app']],['Retrieval',['ChromaDB|MQL5 docs index']],['Model',['Qwen2.5-3B-Instruct|Hugging Face transformers']],['Hardware',['WSL2|RTX 4050 laptop GPU']]],
  stats:[['3B','parameter model'],['100%','local, no cloud API']],shots:['App screenshot','Sample answer']}
 ]},
quant:{
 tag:'I research, test and build trading algorithms.',hint:'Hover over the chart',projects:'Quant projects',
 about:'On the trading side I build MetaTrader 5 Expert Advisors and indicators in MQL5, and backtest every idea before I trust it.',
 projects_list:[
 {slug:'mean-reversion',name:'Mean Reversion EA',desc:'A tick-based MetaTrader 5 Expert Advisor that trades price stretching away from its mean, with a companion indicator.',tags:['MQL5','Mean reversion','ATR','Risk management'],
  sum:'A single-instrument EA that holds one position at a time. Entry is a cross of the moving average plus or minus a Z standard-deviation band, the stop is ATR-based and the take-profit is the mean itself.',
  status:'In active development. An earlier version used a pluggable regime filter (ADX, Hurst, Bollinger width), designed to be swapped for an ONNX classifier later.',
  layers:[['Orchestration',['MeanReversionEA.mq5|OnTick']],['Signal',['Indicators|MA, Z-score, ATR','Band cross entry']],['Execution',['Risk manager','Trade manager']],['Records',['Trade logger','Companion indicator']]],
  stats:[['1','position at a time'],['ATR','based stop'],['MA','take-profit at the mean']],shots:['Strategy tester report','Indicator on a chart','Equity curve']},
 {slug:'zone-recovery',name:'Zone Recovery EA',desc:'An EURUSD breakout EA that manages losing trades with a hedged recovery zone, plus manual and candle-pattern variants.',tags:['MQL5','EURUSD','Breakout','Recovery'],
  sum:'Marks the high and low of the 13:00 UTC candle on M30. A break of the high opens a buy, a break of the low opens a sell, and a zone recovery sequence then manages the trade toward an RR-based target.',
  status:'Backtesting and refining. Filters tested so far include ADX and no trading on Fridays. Variants include a manual-zone version and a three-candle pattern version.',
  layers:[['Reference',['13:00 UTC candle|high and low']],['Entry',['Break of high: buy','Break of low: sell']],['Recovery',['Zone recovery|hedged sequence']],['Filters',['ADX level','No Fridays','Zone size']],['Records',['Daily log|zone, ADX, date']]],
  stats:[['M30','EURUSD timeframe'],['1','sequence per day'],['3','EA variants']],shots:['Strategy tester report','Recovery sequence on a chart','Daily log sample']},
 {slug:'session-tools',name:'Session indicators',desc:'MT5 indicators that map trading sessions and liquidity levels directly on the chart.',tags:['MQL5','Sessions','Liquidity'],
  sum:'Session boxes for Sydney, Tokyo, London and New York with a live panel, liquidity lines for the previous two days and each session’s high and low, and short markers at each session start.',
  status:'Working on live charts and used for backtesting levels across history.',
  layers:[['Input',['Session hours|UTC']],['Logic',['Session ranges|Sydney, Tokyo, London, NY','Day high and low|previous two days']],['Display',['SessionBoxes|boxes and panel','LiquidityLevels|line segments','SessionStartMarkers']]],
  stats:[['3','indicators'],['4','sessions tracked']],shots:['Session boxes on a chart','Liquidity levels on a chart','Session start markers']},
 {slug:'news-backtest',name:'News backtest workflow',desc:'A Colab workflow that checks MT5 backtest results against high-impact economic news.',tags:['Python','Colab','Backtesting'],
  sum:'Compares MT5 backtesting data with Forex Factory high-impact news events to see how trades behave around releases. Shared as a GitHub repository.',
  status:'Repository being structured for sharing.',
  layers:[['Data',['MT5 backtest report','Forex Factory news']],['Analysis',['Colab notebook|Python']],['Output',['GitHub repository']]],
  stats:[['2','data sources']],shots:['Notebook output','Trades around news chart']}
 ]}
};

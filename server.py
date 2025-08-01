import sys
from fastapi import FastAPI,Response
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*","http://localhost:3000"],  # 모든 도메인에서 접근 허용 (보안 필요시 변경 가능)
    allow_credentials=True,
    allow_methods=["*"],  # 모든 HTTP 메서드 허용
    allow_headers=["*"],  # 모든 헤더 허용
)
@app.get("/api/hello")
async def hello(response: Response):
    # CSP 헤더 추가
    response.headers['Content-Security-Policy'] = "default-src 'self'; connect-src 'self' http://localhost:5000"
    return {"message": "Hello from FastAPI!"}

if __name__ == "__main__":
    try:
        import uvicorn
        uvicorn.run(app, host="0.0.0.0", port=5000, reload=False)
    except Exception as e:
        sys.exit(1)
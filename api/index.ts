// Vercel 서버리스 함수 진입점
import type { VercelRequest, VercelResponse } from '@vercel/node';
import express from 'express';
import { registerRoutes } from '../server/routes';
import { serveStatic } from '../server/vite';

// Express 앱을 한 번만 초기화 (서버리스 함수 재사용)
let app: express.Application | null = null;
let isInitialized = false;

async function getApp(): Promise<express.Application> {
  if (app && isInitialized) {
    return app;
  }

  app = express();

  // JSON 파싱
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  // 라우트 등록
  await registerRoutes(app);

  // 에러 핸들러
  app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
  });

  // 정적 파일 서빙 (프로덕션)
  serveStatic(app);

  isInitialized = true;
  return app;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const expressApp = await getApp();
  
  // Express 앱을 Vercel 요청/응답으로 변환
  return new Promise((resolve, reject) => {
    expressApp(req as any, res as any, (err: any) => {
      if (err) {
        reject(err);
      } else {
        resolve(undefined);
      }
    });
  });
}


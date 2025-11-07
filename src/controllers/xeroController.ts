import { Request, Response } from 'express';
import { XeroClient } from 'xero-node';

export const getToken = async (req: Request, res: Response) => {
  try {
    await xeroClient(res);
  } catch (error) {
    console.error('Error in getToken:', error);
    res.status(500).json({ error: 'Failed to initialize Xero client' });
  }
};

async function xeroClient(res: Response) {
  const xero = new XeroClient({
    clientId: '1F07409664B546FC9BB3BAB7B7D896C6',
    clientSecret: 'wRb3CtxM7oUmEcQoHzrpOPoboEYunmKBFINtKFwZviVAFkU2',
    redirectUris: [`http://localhost:3000/api/xero/callback`],
    scopes: 'openid profile email accounting.settings accounting.transactions offline_access'.split(" "),
    state: 'returnPage=my-sweet-dashboard', // custom params (optional)
    httpTimeout: 3000, // ms (optional)
    clockTolerance: 10 // seconds (optional)
  });
  let consentUrl = await xero.buildConsentUrl();
  console.log('consentUrl', consentUrl);
  res.redirect(consentUrl);

  // return await xero.apiCallback(req.url);
}

export const xeroCallback = async (req: Request, res: Response) => {

  console.log('req.query', req.query);
}
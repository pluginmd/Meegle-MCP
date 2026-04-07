import axios, { AxiosRequestConfig } from 'axios';
import { ProxyAgent } from 'proxy-agent';
import { USER_AGENT } from './constants';

const proxyAgent = new ProxyAgent();

const traceMiddleware = <T extends AxiosRequestConfig>(request: T) => {
  if (request.headers) {
    request.headers['User-Agent'] = USER_AGENT;
  }
  return request;
};

export const httpInstance = axios.create({ proxy: false, httpAgent: proxyAgent, httpsAgent: proxyAgent });
httpInstance.interceptors.request.use(traceMiddleware, undefined, { synchronous: true });

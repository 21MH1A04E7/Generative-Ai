import { tavily } from "@tavily/core";
import dotenv from "dotenv"
dotenv.config()

class TavilyService {
  static instance = null;

  constructor() {
    if (TavilyService.instance) {
      return TavilyService.instance;
    }

    const apiKey = process.env.TAVILY_KEY;

    if (!apiKey) {
      throw new Error("TAVILY_KEY environment variable is not configured");
    }

    this.client = tavily({ apiKey });

    TavilyService.instance = this;
  }

  static getInstance() {
    if (!TavilyService.instance) {
      TavilyService.instance = new TavilyService();
    }

    return TavilyService.instance;
  }

  async search(query, options = {}) {
    return this.client.search(query, options);
  }
  getClient(){
    return this.client
  }
}

export default TavilyService.getInstance();
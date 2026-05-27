import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import 'dotenv/config'
class TracelService {
  constructor() {
    this.llm = null;
    this.initLLM();
  }

  initLLM() {
    const provider = process.env.MODEL_PROVIDER;
    if (provider === "deepseek") {
      let apiKey = process.env.DEEPSEEK_API_KEY;
      let baseUrl = process.env.DEEPSEEK_BASE_URL;
      let model = process.env.DEEPSEEK_MODEL;

      this.llm = new ChatOpenAI({
        configuration: {
          baseURL: baseUrl,
        },
        apiKey,
        model,
        temperature: 0.7,
        timeout: 60000,
      });
    }
  }
  async recommend(city, budget, days) {
    if (budget <= 100 || days < 1 || days > 30) {
      return {
        success: false,
        error: "budget 不能小于等于 100，days 不能小于 1 或大于 30",
      };
    }
    if (!city || !budget || !days) {
      return { success: false, error: "city, budget, days 不能为空" };
    }
    try {
      const message = this.getTravelPrompt(city, budget, days);
      console.log('this.llm.invoke000==');
      
      const res = await this.llm.invoke(message);
      console.log('this.llm.invoke==',res);
      return res;
    } catch (error) {
      console.log('this.llm.error.message==',error.message);

      return { success: false, error: error.message };
    }
  }
  getTravelPrompt(city, budget, days) {
    return [
      new HumanMessage(`
        你是一个专业的旅游规划师，负责为用户推荐旅游计划。
        请根据用户输入的目的地城市：${city}、预算：${budget}元和天数：${days}天，生成一个符合要求的旅游计划。
        
        要求：
        1. 旅游计划必须包含用户输入的城市。
        2. 旅游计划必须在预算范围内。
        3. 旅游计划必须在用户输入的天数范围内。
        4. 旅游计划必须包含用户输入的预算和天数。
        5. 旅游计划必须包含用户输入的城市。
        6. 注意事项
        7. 交通建议
        
        `),
    ];
  }
  async chat(message,streamCallback) {
    const messages = [
      new SystemMessage('你是一个专业的旅游规划师，负责为用户推荐旅游计划。请用中文回答用户关于旅游的问题'),
      new HumanMessage(message)
    ]
    try{

    const stream = await this.llm.stream(messages);

    let fullResponse = ''
    for await (const chunk of stream) {
      const content = chunk.content || '';
      if(content.trim() ===''){
        continue;
      }
      fullResponse += content;
      streamCallback(content);
    }
    }catch(err){
      return {
        success:false,
        error:err.message
      }
    }
  }
}

export default new TracelService();

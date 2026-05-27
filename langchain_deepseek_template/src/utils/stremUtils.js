export const createStreamResponse = res=>{
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  return {
    send: (data) => {
      try {
        res.write(`data: ${JSON.stringify(data)}\n\n`); 
      } catch (error) {
        console.error('发送数据到流失败:', error);
      }
    },
    end:()=>{
      try {
        res.write(`event: end\ndata:{'done':true}\n\n `)  
        res.end();
      } catch (error) {
        console.error('结束流失败:', error);
      }
    },
    error:(message)=>{
      try {
        res.write(`data: ${JSON.stringify({error: message})}\n\n`)  
        res.end();
      } catch (error) {
        console.error('流式数据错误:', error);
      }
    }
  }
}
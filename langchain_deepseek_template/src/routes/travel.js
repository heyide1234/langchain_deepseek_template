import express from 'express';
const router = express.Router();
import travelService from '../services/travelService.js';
import { createStreamResponse } from '../utils/stremUtils.js';
router.post('/recommend', async(req, res) => {
    const { city, budget, days } = req.body;
    if(!city || !budget || !days){
        return res.status(400).json({
            message:'参数错误',
            error:'city, budget, days 不能为空'
        })
    }
    const result = await travelService.recommend(city, budget, days);
    res.json({result});
})

router.post('/chat',async (req,res)=>{  
    const {message} = req.body
    if(!message){
        return {
            success:false,
            error:'输入不能为空'
        }
    }
    const stream = createStreamResponse(res)
    const result = await travelService.chat(message,(chunk)=>{
        stream.send({
            type:'chunk',
            content:chunk
        })
    })
    stream.send({type:'complete',data:result})
    stream.end()
})

export default router;

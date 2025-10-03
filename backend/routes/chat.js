import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js";


const router = express.Router();

router.post("/test", async (req, res) => {
  try {
    const thread = new Thread({
      threadId: "456544def",
      title: "Testing nvgnftrew thread2",
    });

    const response = await thread.save();
    res.send(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "failed to save in DB" });
  }
});


// get all threads
router.get("/thread" , async (req , res) => {
    try{
        const AllThreads = await Thread.find({}).sort({updatedAt: -1});

        res.json(AllThreads);
    }catch(err){
        console.log(err);
        res.status(500).json({error: "failed to fetch threads"});
    }
});

//To get the content of specific threads
router.get("/thread/:threadId" , async ( req , res) => {
    const {threadId} = req.params;

    try{
        const threadData = await Thread.findOne({threadId});

        if(!threadData){
            return res.status(404).json({error: "thread not found"});
        }

        res.json(threadData.message);
    }catch(err){
        console.log(err);
        res.status(500).json({error: "failed to fetch chat"})
    }
}); 

router.delete("/thread/:threadId" , async ( req , res) => {
    const {threadId} = req.params;
    try{
         
        const deletedThread = await Thread.findOneAndDelete({threadId});

        if(!deletedThread){
            return res.status(404).json({error: "thread not Found"});
        }
        res.status(200).json({success: "Thread deleted successfully"});

    }catch(err){
        console.log(err);
        return res.status(500).json({error: "Failed to delete Thread"})
    }
})

router.post("/chat" , async (req , res) => {
    const {threadId , message} = req.body;

    if(!threadId || !message){
        return res.status(400).json({error: "missing required fields"});
    }

    try{
        let thread = await Thread.findOne({threadId});

        if(!thread){
            thread = new Thread({
                threadId,
                title: message,
                message: [{role: "user" , content: message}]
            });
        }else{
            thread.message.push({role: "user" , content: message});
        }

        const assistantReply = await getOpenAIAPIResponse(message);   

        if (!assistantReply) {
        return res.status(500).json({ error: "Assistant returned empty response" });
        }
        thread.message.push({role: "assistant" , content: assistantReply});
        thread.updatedAt = new Date();

        await thread.save();
        res.json({reply: assistantReply});

    }catch(err){
        console.log(err);
        res.status(500).json({error: "something went wrong!"});
    }
});

export default router;
 
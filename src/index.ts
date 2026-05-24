// const mongooseUrl= 'mongodb+srv://safehexa:KQGHQQEJXS5v9zm4@branly.d8yg9mp.mongodb.net/?appName=branly';
import express from 'express';
import jwt from 'jsonwebtoken';
// import jwt from 'jsonwebtoken';
import { ContentModel, LinkModel, UserModel } from './db.js';
import { JWT_PASSWORD } from './config.js';
import { userMiddleware } from './middleware.js';
import { random } from './utils.js';


const app = express();
app.use(express.json())
app.post('/api/v1/signup', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    try {
        await UserModel.create({
            username,
            password
        })
        res.json(
            { message: 'User signed up' }
        )
    } catch (e: any) {
        res.status(411).json({ mssage: e.message })
    }

})
app.post('/api/v1/signin', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExsists = await UserModel.findOne({
        username, password
    })
    if (userExsists) {
        const token = jwt.sign(
            { id: userExsists._id }, JWT_PASSWORD
        )
        res.status(200).json({ message: token })
    } else {
        res.status(404).json({ message: 'Invalid credintials' })
    }
})
//@ts-ignore
app.post('/api/v1/content', userMiddleware, async (req, res) => {
    const title = req.body.title;
    const link = req.body.link;
    // const type = req.body.type;
    await ContentModel.create({
        //@ts-ignore
        title, link, userId: req.userId, tags: []

    });
    res.status(200).json({ message: 'Content Added' })
})
// @ts-ignore
app.get('/api/v1/content', userMiddleware, async (req, res) => {
    // @ts-ignores
    const userId = req.userId;

    const content = await ContentModel.find({ userId }).populate('userId', 'username');
    res.json(content)
    
   
})
// @ts-ignore
app.delete('/api/v1/delete', userMiddleware, async(req, res) => {
    const contentId = req.body.contentId;
    await ContentModel.deleteMany(
       { contentId,
        // @ts-ignore
        userId: req.userId,}
    )
    res.json({ message: 'Content Deleted' })

})
// @ts-ignore
app.post('/api/v1/brain/share', userMiddleware, async (req, res) => {
    const share = req.body.share;
    if (share) {
        const exsistingLink = await LinkModel.findOne({
            // @ts-ignore
            userId: req.userId
        });
        if (exsistingLink) { 
            res.json({
                hash: exsistingLink.hash,
            })
                return;
        }
        const hash = random(10);
        await LinkModel.create({
            //@ts-ignore
            userId: req.userId,
            //@ts-ignore
            hash: hash
        });
        res.json({ message: '/share/'+hash })
    } else { 
        await LinkModel.deleteOne({
            //@ts-ignore
            userId: req.userId
        });
        res.json({message: 'Share Link Deleted'})
    }
   

})
app.post('/api/v1/brain/:shareLink', async (req, res) => {
    const hash = req.params.shareLink;
    const link = await  LinkModel.findOne(
        {hash}
    )
    if (!link) { 
        res.status(411).json({ message: 'Invalid Link' })
        return;
    }
    const content = await ContentModel.find({
        // @ts-ignore
        userId: link.userId
    })
    const user = await UserModel.findOne({
        // @ts-ignore
        _id: link.userId
    })
    res.json(
        {
            username: user?.username,
            content: content,
        }
    )

})
app.listen(3000, () => console.log('app is listning on port 3000'))
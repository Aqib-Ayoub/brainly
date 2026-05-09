// const mongooseUrl= 'mongodb+srv://safehexa:KQGHQQEJXS5v9zm4@branly.d8yg9mp.mongodb.net/?appName=branly';
import express from 'express';
import jwt from 'jsonwebtoken';
// import jwt from 'jsonwebtoken';
import { ContentModel, UserModel } from './db.js';
import { JWT_PASSWORD } from './config.js';
import { userMiddleware } from './middleware.js';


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
app.post('/api/v1/brain/share', (req, res) => {

})
app.post('/api/v1/brain/:shareLink', (req, res) => {

})
app.listen(3000, () => console.log('app is listning on port 3000'))
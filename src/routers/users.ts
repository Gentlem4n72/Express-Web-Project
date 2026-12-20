import fs from 'fs'
import express, { type Request, type Response, type NextFunction } from 'express';
import usersMiddleware from "../middlewares/users-middleware.ts"
import {User} from '../models/User.ts';

const router = express.Router();

router.use(usersMiddleware)

router.get('/', async (req: Request, res: Response) => {
  try {
    const users = await User.find()
    console.log(users)
    res.status(200)
    res.send(users)
  } catch (error) {
    res.status(500)
    res.send("Ошибка доступа к БД")
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const user = User.create(req.body)
    console.log(user)
    res.status(201)
    res.send(user)
  } catch (error) {
    res.status(500)
    res.send("Ошибка создания пользователя")
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params);
    if (!user) {
        res.status(404)
        res.send('Пользователь не найден');
        return;
      }
      
      res.send(`Пользователь с id=${user.id} найден. Его имя - ${user.name}`);
  } catch {
    res.status(500)
    res.send("Ошибка поиска пользователя")
  }
});

router.patch('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(req.params, req.body, {new: true});
    res.status(200);
    res.send("Данные пользователя обновлены");
  } catch (error) {
    res.status(500);
    res.send("Ошибка обновления пользователя")
  }
});


router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findByIdAndDelete(req.params);
    res.status(200);
    res.send(`Пользователь удален`);
  } catch (error) {
    res.status(500);
    res.send("Ошибка удаления пользователя")
  }
});

export default router;
import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { IUser, UserDB1 } from "./user.model";

export async function userPlugin(
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) {
  //Get User
  fastify.get("/user", async (request, reply) => {
    return { message: "Hello User!" };
  });

  //Post User

  fastify.post("/user", async (request, reply) => {
    try {
      const data = request.body as Partial<IUser>;
      const user = new UserDB1(data);

      await user.save();

      return { message: "User created successfully", user };
    } catch (err) {
      console.log(err);
    }
  });
}

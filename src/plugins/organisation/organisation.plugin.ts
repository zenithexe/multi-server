import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { IOrganization, OrganizationDb2 } from "./organisation.modal";
import { UserDB1 } from "../user/user.model";

export async function organisationPlugin(
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) {
  fastify.get("/organisation", async (request, reply) => {
    const organisations = await OrganizationDb2.find().lean();

    if (organisations.length === 0) {
      return { message: "No organisations found" };
    }

    //Populating User Details
    const organisation_UserPopulated = await Promise.all(
      organisations.map(async (org) => {
        if (org.users.length > 0) {
          const _users = await UserDB1.find({ _id: { $in: org.users } }).lean();
          return { ...org, users: _users }; // overwrite only in the returned object
        }
        return org;
      })
    );

    return {
      message: "Hello Organisation!",
      organisation_UserPopulated,
    };
  });

  fastify.post("/organisation", async (request, reply) => {
    const data = request.body as Partial<IOrganization>;

    console.log("Create Org Data", data);

    const organisation = new OrganizationDb2(data);

    await organisation.save();

    return { message: "Organisation created successfully", organisation };
  });

  fastify.get("/organisation/users", async (request, reply) => {
    return { message: "Hello Organisation Users!" };
  });
}

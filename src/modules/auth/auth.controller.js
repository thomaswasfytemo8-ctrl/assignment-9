import { Router } from "express";
import { checkUserExist, createUser } from "../user/user.service.js";
import {
  BadRequestException,
  ConflictException,
  compare,
  NotFoundException,
  SYS_MASSEGE,
  SYS_ROLE,
  hash,
} from "../../common/index.js";
import { decryption, encryption } from "../../common/utils/eccrypton.utils.js";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/signup", async (req, res, next) => {
  const { email, phoneNumber } = req.body;

  const userExist = await checkUserExist({
    $or: [
      { email: { $eq: email, $exists: true, $ne: null } },
      { phoneNumber: { $eq: phoneNumber, $exists: true, $ne: null } },
    ],
  });

  // fail case >> user exist
  if (userExist) throw new ConflictException(SYS_MASSEGE.user.alreadyExist);
  req.body.role = SYS_ROLE.user;

  // prepare data
  // hash password
  req.body.password = await hash(req.body.password);
  if (req.body.phoneNumber) {
    req.body.phoneNumber = encryption(phoneNumber);
  }
  const createdUser = await createUser(req.body);

  return res.status(201).json({
    massege: SYS_MASSEGE.user.created,
    success: true,
    data: { createdUser },
  });
});

router.post("/login", async (req, res, next) => {
  // get data from request
  const { email, password } = req.body;

  // check user exist
  const userExist = await checkUserExist({
    email: { $eq: email, $exists: true, $ne: null },
  });

  // check password
  const match = await compare(password, userExist?.password || "fd");

  // fail case >> user not exist
  if (!userExist) throw new BadRequestException("invalid credentials");

  if (!match) throw new BadRequestException("invalid credentials");

  // const userData = JSON.parse(JSON.stringify(userExist)); // >> deep copy
  // generate token
  const accesToken = jwt.sign(
    {
      sub: userExist._id,
      role: userExist.role,
    },
    "fkdjfdjvkvsdkjvnv",
    {
      expiresIn: "1h",
    },
  );
  
  // delete userData.password;
  userExist.password = undefined;

  // send response
  return res.status(200).json({
    massege: "login successfully",
    success: true,
    data: { accesToken },
  });
});

// router.get("/refresh-token", (req, res, next) => {
//   // req.headres
//   const { authorization } = req.headers; // refresh token
//   // check token valid
//   const payload = verifyToken(authorization, "vdivbviubviuebviebvivbeiv");
//   delete payload.iat;
//   delete payload.exp;

//   const { accesToken, refreshToken } = generateTokens(payload);

//   return res.status(200).json({
//     massege: "token refreshed successfully",
//     data: { accesToken, refreshToken },
//   });
//   // console.log({ payload });
// });

export default router;
// const datae = encryption('nagy')
// console.log({datae})
// const decryptdata = decryption("36cf0307c15e709ea6a6c4cfe43c1364:fe0dcd8d27dc6ed65b24ffafba1975f2:fd39f59b6fc3873decb7f2e16bb328ce")
// console.log({decryptdata})
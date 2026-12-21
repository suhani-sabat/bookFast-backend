import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";

const registerUser = asyncHandler(async (req, res) => {
  const { name, age, email, password } = req.body;

  // 1. Validate required fields
  if (!name || !age || !email || !password) {
    throw new ApiError(400, "All fields (name, age, email, password) are required");
  }

  // 2. Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, "User with this email already exists");
  }

  // 3. Create user (pre-save hook in user.model.js hashes the password automatically)
  const user = await User.create({
    name,
    age,
    email,
    password,
  });

  // 4. Fetch the created user WITHOUT the password field before sending it back
  const createdUser = await User.findById(user._id).select("-password");

  return res
    .status(201)
    .json(new ApiResponse(201, createdUser, "User registered successfully!"));
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // 1. Validate input
  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  // 2. Find user by email
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, "User does not exist");
  }

  // 3. Check password using the method we added to user.model.js
  const isPasswordValid = await user.isPasswordCorrect(password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  // 4. Generate the signed JWT Access Token
  const accessToken = user.generateAccessToken();

  // 5. Remove password before sending user data back
  const loggedInUser = await User.findById(user._id).select("-password");

  return res.status(200).json(
    new ApiResponse(
      200,
      { user: loggedInUser, accessToken },
      "User logged in successfully!"
    )
  );
});

export { registerUser, loginUser };
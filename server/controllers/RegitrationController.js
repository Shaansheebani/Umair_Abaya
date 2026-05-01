const UserModel = require("../models/RegistrationModel");
const Order = require("../models/orderModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const { sendMailer } = require("../utils/mail");

// Register new user (Create)
const Registration = async (req, res) => {
  const {
    firmName,
    contactName,
    contactType,
    mobile1,
    mobile2,
    whatsapp,
    email,
    state,
    city,
    pincode,
    address,
    password,
    limit,
    discount,
    gstNumber,
    userType,
  } = req.body;

  console.log("data reached here");
  console.log(req.body);

  try {
    // Check if user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User already exists with this email." });
    }
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters and contain a letter and a number",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    let finalUserType = "Casual";
    let isApproved = true;

    if (userType === "Vendor") {
      finalUserType = "pending_vendor";
      isApproved = false;
    }


    // Create user
    const user = await UserModel.create({
      firmName,
      contactName,
      contactType,
      mobile1,
      mobile2,
      whatsapp,
      email,
      state,
      city,
      pincode,
      address,
      password: hashedPassword,
      limit,
      discount,
      gstNumber,
      userType: finalUserType,
      isApproved,
    });


    if (user.email) {
      await sendMailer({
        to: user.email,
        subject: "Welcome to Umair Abaya 🎉",
        HtmlMessage: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6">
            <h2>Hello ${user.contactName || user.firmName},</h2>
            <p>
              Congratulations! 🎉 <br/>
              Your account has been <strong>Created</strong>.
            </p>
            <p>
              You can now log in and access your account.
            </p>
            <br/>
            <p>
              Regards,<br/>
              <strong>Team Burkha</strong>
            </p>
          </div>
        `,
      });
    }

    res
      .status(201)
      .json({ message: "User successfully registered!", userId: user._id });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "An error occurred during registration." });
  }
};

// Get single user by ID (Read)
const getUserById = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res
      .status(500)
      .json({ message: "An error occurred while fetching the user." });
  }
};

// Update user (Update)
// Make sure this is installed

const updateUser = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    // If password is being updated, hash it first
    if (updateData.password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(updateData.password, salt);
    }

    const updatedUser = await UserModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found." });
    }

    // ✅ Send email after successful update
    // const transporter = nodemailer.createTransport({
    //   service: "gmail", // or use SMTP settings for production
    //   auth: {
    //     user: 'adityajainghetal@gmail.com',
    //      pass: 'wjiv vwra gbpo mkgr'
    //   },
    // });

    // const mailOptions = {
    //   from: "adityajainghetal@gmail.com",
    //   to: updatedUser.email, // make sure `email` is in the user model
    //   subject: "Your Profile Has Been Updated",
    //   html: `
    //     <h3>Hello ${updatedUser.name || "User"},</h3>
    //     <p>Your profile has been updated successfully.</p>
    //     <p>If you didn't request this update, please contact support immediately.</p>
    //     <br />
    //     <p>Thank you,<br />Team</p>
    //   `,
    // };

    // await transporter.sendMail(mailOptions);

    res
      .status(200)
      .json({ message: "User updated successfully!", user: updatedUser });
  } catch (error) {
    console.error("Error updating user:", error);
    res
      .status(500)
      .json({ message: "An error occurred while updating the user." });
  }
};

// Delete user (Delete)
const deleteUser = async (req, res) => {
  try {
    const deletedUser = await UserModel.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found." });
    }
    res.status(200).json({ message: "User deleted successfully!" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res
      .status(500)
      .json({ message: "An error occurred while deleting the user." });
  }
};


// user login

// Dummy SMS function (replace with real gateway later)
async function sendSMS({ to, message }) {
  console.log(`SMS sent to ${to}: ${message}`);
}

const Login = async (req, res) => {
  const { email, password, mobile1 } = req.body;

  // ❌ Invalid combinations
  if ((email && mobile1) || (!email && !mobile1) || !password) {
    return res.status(400).json({
      error:
        "Provide either email and password or mobile number and password, but not both.",
    });
  }

  try {
    let user;

    // 🔹 EMAIL LOGIN
    if (email) {
      user = await UserModel.findOne({ email });
      if (!user) {
        return res.status(401).json({ error: "Invalid email or password." });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ error: "Invalid email or password." });
      }

      // optional email notification
      // await sendMailer({ to: user.email, subject: "Login Successful" });
    }

    // 🔹 MOBILE LOGIN
    else if (mobile1) {
      user = await UserModel.findOne({ mobile1 });
      if (!user) {
        return res
          .status(401)
          .json({ error: "Invalid mobile number or password." });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res
          .status(401)
          .json({ error: "Invalid mobile number or password." });
      }

      await sendSMS({
        to: mobile1,
        message: "You have successfully logged in to Burkha!",
      });
    }

    // 🔥 EFFECTIVE ROLE LOGIC
    let effectiveRole = user.userType;

    // pending vendor → treat as Casual
    if (user.userType === "pending_vendor" && !user.isApproved) {
      effectiveRole = "Casual";
    }

    // 🔐 JWT TOKEN
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || "fiuhfulhffhkjhfskjhi",
      { expiresIn: "7d" }
    );

    // ✅ SUCCESS RESPONSE
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        ...user._doc,
        password: undefined,
        effectiveRole,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


// Get all users (excluding passwords)
const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find({}, { password: 0 });
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "An error occurred while fetching users." });
  }
};

// Get vendor/order by ID
const getVendorById = async (req, res) => {
  try {
    const product = await Order.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Reset password
const resetPassword = async (req, res) => {
  const { oldPassword, newPassword, confirmPassword, email } = req.body;

  try {
    if (!oldPassword || !newPassword || !confirmPassword || !email) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "New passwords do not match." });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Old password is incorrect." });
    }

    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(newPassword)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters and contain a letter and a number",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await UserModel.findOneAndUpdate({ email }, { password: hashedPassword });

    res.status(200).json({ message: "Password reset successfully." });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ message: "Server error during password reset." });
  }
};

const approveVendor = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔄 approve vendor
    user.userType = "Vendor";
    user.isApproved = true;
    await user.save();

    //  SEND EMAIL TO VENDOR

    if (user.email) {
      await sendMailer({
        to: user.email,
        subject: "Vendor Account Approved 🎉",
        HtmlMessage: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6">
            <h2>Hello ${user.contactName || user.firmName || "Vendor"},</h2>
            <p>
              Congratulations! 🎉 <br/>
              Your vendor account has been <strong>approved</strong>.
            </p>
            <p>
              You can now log in and access all vendor features.
            </p>
            <br/>
            <p>
              Regards,<br/>
              <strong>Team Burkha</strong>
            </p>
          </div>
        `,
      });
    }

    res.json({
      message: "Vendor approved successfully and email sent",
    });
  } catch (err) {
    console.error("Approve vendor error:", err);
    res.status(500).json({ message: "Approval failed" });
  }
};


module.exports = {
  Registration,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  Login,
  getVendorById,
  resetPassword,
  approveVendor,
};

import React, { useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";

const UpdateProfileDialog = ({ open, setOpen }) => {

  const dispatch = useDispatch();
  const { user } = useSelector(store => store.auth);
  const [loading, setLoading] = useState(false);

  const [input, setInput] = useState({
    fullname: user?.fullname || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.join(", ") || "",
    file: null,
  });

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const fileChangeHandler = (e) => {
    setInput({ ...input, file: e.target.files[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("fullname", input.fullname);
      formData.append("email", input.email);
      formData.append("phoneNumber", input.phoneNumber);
      formData.append("bio", input.bio);
      formData.append("skills", input.skills);

      if (input.file) {
        formData.append("file", input.file);
      }

      const res = await axios.post(`${USER_API_END_POINT}/profile/update`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success("Profile updated successfully");
        setOpen(false);
      }

    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent
        onInteractOutside={() => setOpen(false)}
        className="w-[95%] sm:max-w-lg rounded-xl sm:rounded-2xl p-4 sm:p-6"
      >
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl font-bold">
            Update Profile
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={submitHandler}>
          <div className="flex flex-col gap-4 py-4">

            {/* Name */}
            <div className="flex flex-col sm:grid sm:grid-cols-4 gap-2 sm:gap-4">
              <Label className="sm:text-right text-sm">Name</Label>
              <Input
                className="w-full sm:col-span-3"
                name="fullname"
                value={input.fullname}
                onChange={changeEventHandler}
              />
            </div>

            {/* Email */}
            <div className="flex flex-col sm:grid sm:grid-cols-4 gap-2 sm:gap-4">
              <Label className="sm:text-right text-sm">Email</Label>
              <Input
                className="w-full sm:col-span-3"
                name="email"
                value={input.email}
                onChange={changeEventHandler}
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col sm:grid sm:grid-cols-4 gap-2 sm:gap-4">
              <Label className="sm:text-right text-sm">Number</Label>
              <Input
                className="w-full sm:col-span-3"
                name="phoneNumber"
                value={input.phoneNumber}
                onChange={changeEventHandler}
              />
            </div>

            {/* Bio */}
            <div className="flex flex-col sm:grid sm:grid-cols-4 gap-2 sm:gap-4">
              <Label className="sm:text-right text-sm">Bio</Label>
              <Input
                className="w-full sm:col-span-3"
                name="bio"
                value={input.bio}
                onChange={changeEventHandler}
              />
            </div>

            {/* Skills */}
            <div className="flex flex-col sm:grid sm:grid-cols-4 gap-2 sm:gap-4">
              <Label className="sm:text-right text-sm">Skills</Label>
              <Input
                className="w-full sm:col-span-3"
                name="skills"
                value={input.skills}
                onChange={changeEventHandler}
              />
            </div>

            {/* Resume */}
            <div className="flex flex-col sm:grid sm:grid-cols-4 gap-2 sm:gap-4">
              <Label className="sm:text-right text-sm">Resume</Label>
              <Input
                className="w-full sm:col-span-3"
                type="file"
                accept="application/pdf"
                onChange={fileChangeHandler}
              />
            </div>

          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-3">
            {loading ? (
              <Button className="w-full flex items-center justify-center">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </Button>
            ) : (
              <Button type="submit" className="w-full">
                Update
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDialog;

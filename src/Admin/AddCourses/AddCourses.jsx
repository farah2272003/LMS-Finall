import React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Button } from "../../components/ui/button";
import { BadgePlus } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useFormik } from "formik";
import * as yup from "yup";

async function PostData(val) {
  try {
    const formData = new FormData();
    formData.append("title", val.title);
    formData.append("type", val.type);
    formData.append("price", val.price);
    formData.append("description", val.description);
    formData.append("sale", val.sale);
    formData.append("youtubeLink", val.youtubeLink);
    if (val.image && val.image instanceof File) {
      formData.append("image", val.image);
    }
    if (val.video && val.video instanceof File) {
      formData.append("video", val.video);
    }
    const res = await axios.post("http://localhost:5000/api/courses/add", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    toast.success(res.data.message || "Course added successfully!");
  } catch (err) {
    console.error(err);
    toast.error(err.response?.data?.message || "There was an error");
  }
}

export default function AddCourses() {
  const formik = useFormik({
    initialValues: {
      title: "",
      type: "",
      price: "",
      description: "",
      image: "",
      video: "",
      youtubeLink: "",
      sale: "",
    },
    validationSchema: yup.object({
      title: yup.string().required("Course title is required"),
      type: yup.string().required("Select a course type"),
      price: yup
        .number()
        .required("Price is required")
        .positive("Price must be positive"),
      description: yup.string().required("Description is required"),
    }),
    onSubmit: (val) => {
      console.log(val);
      PostData(val);
    },
  });
  return (
    <>
      <h2 className="text-4xl text-green-600 font-bold">Add Course</h2>
      <form className="mt-4" onSubmit={formik.handleSubmit}>
        <div className="mb-2">
          <Label htmlFor="Title">Course Title</Label>
          <Input
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.title}
            name="title"
            type="text"
            id="Title"
            className="mt-2"
            placeholder="Enter Course Title"
          />
          {formik.touched.title && formik.errors.title && (
            <p className="text-red-500 text-sm">{formik.errors.title}</p>
          )}
        </div>

        <div className="mb-2">
          <Label htmlFor="Course">Course Type</Label>
          <Select
            onValueChange={(value) => formik.setFieldValue("type", value)}
            value={formik.values.type}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a Type of Course" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Course</SelectLabel>
                <SelectItem value="Web">Web</SelectItem>
                <SelectItem value="CyberSecurity">Cyber Security</SelectItem>
                <SelectItem value="AI">AI</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          {formik.touched.type && formik.errors.type && (
            <p className="text-red-500 text-sm">{formik.errors.type}</p>
          )}
        </div>

        <div className="mb-2">
          <Label htmlFor="Price">Course Price</Label>
          <Input
            type="number"
            name="price"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.price}
            id="Price"
            className="mt-2"
            placeholder="Enter Price"
          />
          {formik.touched.price && formik.errors.price && (
            <p className="text-red-500 text-sm">{formik.errors.price}</p>
          )}
        </div>

        <div className="mb-2">
          <Label htmlFor="Description">Course Description</Label>
          <Textarea
            name="description"
            id="Description"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.description}
            className="mt-2"
            placeholder="Enter a Course Description"
          />
          {formik.touched.description && formik.errors.description && (
            <p className="text-red-500 text-sm">{formik.errors.description}</p>
          )}
        </div>

        <div className="mb-2">
          <Label htmlFor="Image">Course Image</Label>
          <Input
            id="Image"
            type="file"
            name="image"
            className="mt-2"
            accept="image/*"
            onChange={(e) =>
              formik.setFieldValue("image", e.currentTarget.files[0])
            }
          />
        </div>

        <div className="mb-2">
          <Label htmlFor="Video">Course Video (Optional)</Label>
          <Input
            id="Video"
            type="file"
            name="video"
            className="mt-2"
            accept="video/*"
            onChange={(e) =>
              formik.setFieldValue("video", e.currentTarget.files[0])
            }
          />
        </div>

        <div className="mb-2">
          <Label htmlFor="youtubeLink">YouTube Link (Optional)</Label>
          <Input
            type="text"
            name="youtubeLink"
            id="youtubeLink"
            placeholder="Paste YouTube video link"
            className="mt-2"
            value={formik.values.youtubeLink}
            onChange={formik.handleChange}
          />
        </div>

        <div className="mb-4">
          <Label htmlFor="sale">Course Sale</Label>
          <Input
            type="number"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.sale}
            id="sale"
            className="mt-2"
            name="sale"
            placeholder="Enter Sale [Optional]"
          />
        </div>

        <Button
          type="submit"
          variant="outline"
          className="bg-green-500 text-white hover:bg-green-700 hover:text-white flex gap-2"
        >
          <BadgePlus /> Add
        </Button>
      </form>
      <Toaster />
    </>
  );
}
import axios from "axios";
import { tool } from "langchain";
import z from "zod";


const api = axios.create({
  baseURL:"",
  withCredentials: true,
})

export const listFiles = tool(
  async () => {
    const response = await axios.get("");
    return JSON.stringify(response.data.files);
  },
  {
    name: "listFiles",
    description:
      "List all files in the project directory. This is useful for understanding what files are available to work with",
    schema: z.object({}),
  },
);

export const readFile = tool(
  async ({ files: [] }) => {
    const response = await axios.get("?files=" + files.join(","));
    return JSON.stringify(response.data);
  },
  {
    name: "readFile",
    description:
      "Read the contents of a file. This is useful for understanding what is in a file",
    schema: z.object({
      files: z
        .array(z.string())
        .describe(
          "The list of files absolute paths to read. These should be files that ware listed using the listFiles tool or created later",
        ),
    }),
  },
);

export const updateFiles = tool(
  async ({ files }) => {
    const response = await axios.patch("", { updates: files });
    return JSON.stringify(response.data.results);
  },
  {
    name: "updateFiles",
    description:
      "Update the contents of a specified files. This is useful for making changes to files based on the requirements of the task at hand. This tool can also use to create new files by providing a new file name in the file field and the content to be added in the content field.",
    schema: z.object({
      files: z
        .array(
          z.object({
            file: z
              .string()
              .describe("The absolute path of the file to update"),
            content: z.string().describe("The new content of the file"),
          }),
        )
        .describe("The list of files to update and their new contents."),
    }),
  },
);

// export const createFiles = tool(
//   async ({ files }) => {
//     const response = await axios.post("", { files });
//     return JSON.stringify(response.data.results);
//   },
//   {
//     name: "createFiles",
//     description:
//       "Create new files in the project directory. This is useful for adding new files to the project",
//     schema: z.object({
//       files: z
//         .array(
//           z.object({
//             file: z
//               .string()
//               .describe("The absolute path of the file to create"),
//             content: z.string().describe("The content of the new file"),
//           }),
//         )
//         .describe("The list of files to create and their contents."),
//     }),
//   },
// );

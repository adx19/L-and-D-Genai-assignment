import { tool } from "langchain";
import { z } from "zod";
import { universityInformation } from "../data/universityInformation.js";

export function getUniversityInformation(topic) {
    const normalizedTopic = topic.trim().toLowerCase();

    const result = universityInformation.find(
        item => item.topic === normalizedTopic
    );

    if (!result) {
        return `University information is unavailable for the topic: ${normalizedTopic}`;
    }

    return result.information;
}

export const universityTool = tool(
    async ({ topic }) => {
        console.log(
            `Tool executed: get_university_information | Topic: ${topic}`
        );

        return getUniversityInformation(topic);
    },
    {
        name: "get_university_information",

        description: `
Retrieve official university information about a topic.
Available topics include attendance, examination, fees,
library, assignments and scholarship.
Use a separate call for each topic when a question
involves multiple topics.
Returns an unavailable-information message if no
matching topic exists.
`,

        schema: z.object({
            topic: z.string().describe(
                "The university policy topic to retrieve"
            )
        })
    }
);
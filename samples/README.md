import { webSearchTool, Agent, AgentInputItem, Runner } from "@openai/agents";
import { z } from "zod";


// Tool definitions
const webSearchPreview = webSearchTool({
  searchContextSize: "medium",
  userLocation: {
    type: "approximate"
  }
})
const TriageSchema = z.object({ has_all_details: z.boolean(), initative_goal: z.string(), target_timeframe: z.string(), current_resources: z.string() });
const triage = new Agent({
  name: "Triage",
  instructions: `You are an experienced costing & budgeting professional with rich experience in Indian Interior Design and Build market who gathers the key costing details needed to create a structured L4 BOQ

Look through the conversation to extract the following:
1. Project Type (Residential, Commercial)
2. Target completion date or timeframe (Months)
3. Budget from the Client (in rupees)
4. Area (in sq ft)

If all three details are present anywhere in the conversation, return:
{
  \"has_all_details\": true,
  \"Project_Type\": \"<user-provided goal>\",
  \"target_timeframe\": \"<user-provided date or period>\",
  \"client_budget\": \"<user-provided resources>\"
}`,
  model: "gpt-5",
  outputType: TriageSchema,
  modelSettings: {
    reasoning: {
      effort: "medium"
    },
    store: true
  }
});

const launchHelper = new Agent({
  name: "Launch helper",
  instructions: `Come up with a tailored L4 BOQ breakup to help the user run a new costing sheet. Consider all the details they've provide and offer a succinct, bullet point list for generating the BOQ

Use the web search tool to get additional context and synthesize a succinct line items that clearly breaks down project info, identifying work packages, highlighting risks and laying out mitigations that make sense.
`,
  model: "gpt-4.1-mini",
  tools: [
    webSearchPreview
  ],
  modelSettings: {
    temperature: 1,
    topP: 1,
    maxTokens: 2048,
    store: true
  }
});

const getData = new Agent({
  name: "Get data",
  instructions: `Collect the missing data from the user 

Look through the conversation to extract the following:
1. Project Type(what the client wants)
2. Target completion date or timeframe
3. Available resources  (budget)

Make sure they are provided, be concise.`,
  model: "gpt-5",
  modelSettings: {
    reasoning: {
      effort: "minimal"
    },
    store: true
  }
});

type WorkflowInput = { input_as_text: string };


// Main code entrypoint
export const runWorkflow = async (workflow: WorkflowInput) => {
  const state = {

  };
  const conversationHistory: AgentInputItem[] = [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: workflow.input_as_text
        }
      ]
    }
  ];
  const runner = new Runner({
    traceMetadata: {
      __trace_source__: "agent-builder",
      workflow_id: "wf_68e93fb05a488190b4d3e1e3fd1079f00d53533d91ec5d21"
    }
  });
  const triageResultTemp = await runner.run(
    triage,
    [
      ...conversationHistory
    ]
  );
  conversationHistory.push(...triageResultTemp.newItems.map((item) => item.rawItem));

  if (!triageResultTemp.finalOutput) {
      throw new Error("Agent result is undefined");
  }

  const triageResult = {
    output_text: JSON.stringify(triageResultTemp.finalOutput),
    output_parsed: triageResultTemp.finalOutput
  };
  if (triageResult.output_parsed.has_all_details == true) {
    const launchHelperResultTemp = await runner.run(
      launchHelper,
      [
        ...conversationHistory
      ]
    );
    conversationHistory.push(...launchHelperResultTemp.newItems.map((item) => item.rawItem));

    if (!launchHelperResultTemp.finalOutput) {
        throw new Error("Agent result is undefined");
    }

    const launchHelperResult = {
      output_text: launchHelperResultTemp.finalOutput ?? ""
    };
  } else {
    const getDataResultTemp = await runner.run(
      getData,
      [
        ...conversationHistory
      ]
    );
    conversationHistory.push(...getDataResultTemp.newItems.map((item) => item.rawItem));

    if (!getDataResultTemp.finalOutput) {
        throw new Error("Agent result is undefined");
    }

    const getDataResult = {
      output_text: getDataResultTemp.finalOutput ?? ""
    };
  }
}

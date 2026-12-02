// ============================================================
// Genesys Cloud Universal Architect Flow Designer
// ============================================================
//
// Purpose:
// Design Genesys Cloud Architect flows using a consistent
// structure across supported flow types.
//
// Initial version:
// - Define supported flow types
// - Establish design defaults
// - Establish instrumentation settings
// - Validate basic flow requests
//
// Future capabilities:
// - Generate Architect tasks and menus
// - Generate Archy YAML
// - Configure barge-in
// - Configure Call.Log
// - Set and append participant data
// - Initialize and set Flow Outcomes
// - Add Flow Milestones
// - Generate flow diagrams
//
// This module does not create or publish flows yet.
// ============================================================


// ------------------------------------------------------------
// Supported Architect flow types
// ------------------------------------------------------------

export const ARCHITECT_FLOW_TYPES = [
  'inboundcall',
  'inqueuecall',
  'outboundcall',
  'securecall',
  'voicemail',
  'surveyinvite',
  'inboundmessage',
  'inqueuemessage',
  'inboundemail',
  'inqueueemail',
  'inboundchat',
  'bot',
  'digitalbot',
  'workflow',
  'commonmodule',
];


// ------------------------------------------------------------
// Default design configuration
// ------------------------------------------------------------

export const DESIGN_DEFAULTS = {

  bargeIn: 'auto',

  logging: {
    enabled: true,
    prefix: 'MCP',
  },

  participantData: {
    enabled: true,
    journeyAttribute: 'MCP.JourneyPath',
    lastStepAttribute: 'MCP.LastStep',
    errorAttribute: 'MCP.LastError',
  },

  flowOutcomes: {
    enabled: true,
  },

  flowMilestones: {
    enabled: true,
  },

  commonModules: {
    enabled: true,
  },

  errorHandling: {
    enabled: true,
  },

  publishAutomatically: false,
};


// ------------------------------------------------------------
// Validate a basic flow design request
// ------------------------------------------------------------

export function validateArchitectDesign(spec) {

  const errors = [];

  if (
    !spec ||
    typeof spec !== 'object' ||
    Array.isArray(spec)
  ) {
    return {
      valid: false,
      errors: [
        'Flow specification must be an object.',
      ],
    };
  }

  if (
    typeof spec.name !== 'string' ||
    !spec.name.trim()
  ) {
    errors.push(
      'Flow name is required.'
    );
  }

  if (
    !ARCHITECT_FLOW_TYPES.includes(
      spec.flow_type
    )
  ) {
    errors.push(
      `Unsupported flow type: ${spec.flow_type}`
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// ------------------------------------------------------------
// Inbound call flow design planner
// ------------------------------------------------------------

export function designInboundCallFlow(spec) {

  const validation =
    validateArchitectDesign(spec);

  if (!validation.valid) {
    return {
      valid: false,
      errors: validation.errors,
    };
  }

  if (spec.flow_type !== 'inboundcall') {
    return {
      valid: false,
      errors: [
        'This designer currently supports inboundcall only.',
      ],
    };
  }

  const design = {
    name: spec.name,
    flowType: 'inboundcall',

    published: false,

    structure: {
      startup: {
        name: 'Start',
        actions: [
          'Initialize flow variables',
          'Log flow entry',
          'Set participant data',
        ],
      },

      tasks: [
        {
          name: 'Initialize Interaction',
          purpose: 'Prepare variables and tracking',
        },
        {
          name: 'Evaluate Business Hours',
          purpose: 'Determine open or closed routing',
        },
        {
          name: 'Handle Customer Request',
          purpose: 'Process the selected service',
        },
        {
          name: 'Transfer to Queue',
          purpose: 'Route to the correct destination',
        },
        {
          name: 'Handle Error',
          purpose: 'Recover from unexpected failures',
        },
      ],

      menus: [
        {
          name: 'Main Menu',
          purpose: 'Present customer routing options',
          bargeIn: true,
        },
      ],
    },

    instrumentation: {
      logging: DESIGN_DEFAULTS.logging,

      participantData:
        DESIGN_DEFAULTS.participantData,

      flowOutcomes:
        DESIGN_DEFAULTS.flowOutcomes,

      flowMilestones:
        DESIGN_DEFAULTS.flowMilestones,
    },

    dependencies: {
      queues: [],
      schedules: [],
      commonModules: [],
      outcomes: [],
      milestones: [],
    },

    nextStep:
      'Generate Architect actions and Archy YAML.',
  };

  return {
    valid: true,
    design,
  };
}

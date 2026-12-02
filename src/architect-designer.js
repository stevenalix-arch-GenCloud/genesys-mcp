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

// ------------------------------------------------------------
// Architect component classification
// ------------------------------------------------------------
//
// Determines whether a requested flow component should be
// designed as a Task, Menu, or Common Module.
//
// This is design guidance only.
// It does not generate Archy YAML yet.
// ------------------------------------------------------------

export function classifyArchitectComponent(component) {

  if (
    !component ||
    typeof component !== 'object' ||
    Array.isArray(component)
  ) {
    return {
      valid: false,
      error: 'Component must be an object.',
    };
  }

  const name = String(
    component.name || ''
  ).trim();

  if (!name) {
    return {
      valid: false,
      error: 'Component name is required.',
    };
  }

  const type = String(
    component.type || ''
  ).trim().toLowerCase();

  const hasChoices =
    Array.isArray(component.choices) &&
    component.choices.length > 0;

  const isReusable =
    component.reusable === true;

  const hasBusinessLogic =
    component.has_business_logic === true;

  const requiresDataAction =
    component.requires_data_action === true;

  let recommendedType = 'task';
  let reason = '';

  // Reusable logic shared across flows
  if (isReusable) {
    recommendedType = 'common_module';

    reason =
      'This component contains reusable logic that may be shared across multiple flows.';
  }

  // Customer navigation
  else if (
    hasChoices &&
    !hasBusinessLogic &&
    !requiresDataAction
  ) {
    recommendedType = 'menu';

    reason =
      'This component presents navigation choices without requiring complex processing.';
  }

  // Business processing
  else {
    recommendedType = 'task';

    reason =
      'This component performs processing, decisions, data actions, or routing logic.';
  }

  // Menus are primarily a voice-flow construct.
  // Digital and workflow designs will use media-appropriate
  // actions rather than blindly generating voice menus.

  return {
    valid: true,
    name,
    requestedType: type || null,
    recommendedType,
    reason,
    requiresDataAction,
    reusable: isReusable,
  };
}

  // ----------------------------------------------------------
  // Classify requested flow components
  // ----------------------------------------------------------

  const requestedComponents =
    Array.isArray(spec.components)
      ? spec.components
      : [];

  const classifiedComponents =
    requestedComponents.map((component) => {
      return classifyArchitectComponent(component);
    });

  const invalidComponents =
    classifiedComponents.filter(
      (component) => !component.valid
    );

  if (invalidComponents.length) {
    return {
      valid: false,
      errors: invalidComponents.map(
        (component) => component.error
      ),
    };
  }

  const requestedTasks =
    classifiedComponents.filter(
      (component) =>
        component.recommendedType === 'task'
    );

  const requestedMenus =
    classifiedComponents.filter(
      (component) =>
        component.recommendedType === 'menu'
    );

  const requestedCommonModules =
    classifiedComponents.filter(
      (component) =>
        component.recommendedType === 'common_module'
    );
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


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

export interface CalculatorEstimateDraft {
  monthlyRevenue: number;
  missedCallsPerWeek: number;
  closeRate: number;
  averageSale: number;
}

export interface AttachedWorkflowDraft {
  trigger: string;
  actions: [string, string];
  summary: string;
}

export interface EnquiryDraft {
  estimate: CalculatorEstimateDraft | null;
  workflow: AttachedWorkflowDraft | null;
}

// Held strictly in memory so figures carry into /contact ONLY when the user clicks
// "Use this estimate" or "Attach this workflow to an enquiry".
let currentDraft: EnquiryDraft = {
  estimate: null,
  workflow: null,
};

export function setCalculatorEstimate(estimate: CalculatorEstimateDraft): void {
  currentDraft = {
    ...currentDraft,
    estimate,
  };
}

export function clearCalculatorEstimate(): void {
  currentDraft = {
    ...currentDraft,
    estimate: null,
  };
}

export function setAttachedWorkflow(workflow: AttachedWorkflowDraft): void {
  currentDraft = {
    ...currentDraft,
    workflow,
  };
}

export function clearAttachedWorkflow(): void {
  currentDraft = {
    ...currentDraft,
    workflow: null,
  };
}

export function getEnquiryDraft(): EnquiryDraft {
  return {
    estimate: currentDraft.estimate ? { ...currentDraft.estimate } : null,
    workflow: currentDraft.workflow
      ? {
          trigger: currentDraft.workflow.trigger,
          actions: [currentDraft.workflow.actions[0], currentDraft.workflow.actions[1]],
          summary: currentDraft.workflow.summary,
        }
      : null,
  };
}

export function clearEnquiryDraft(): void {
  currentDraft = {
    estimate: null,
    workflow: null,
  };
}

export function formatEstimateLine(estimate: CalculatorEstimateDraft): string {
  const formattedMonthly = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.round(estimate.monthlyRevenue));
  return `Missed-call estimate: ${formattedMonthly} a month (${estimate.missedCallsPerWeek} missed calls/week, ${estimate.closeRate}% close rate, $${estimate.averageSale.toLocaleString('en-US')} average sale).`;
}

export function formatWorkflowLine(workflow: AttachedWorkflowDraft): string {
  return `Workflow built: ${workflow.trigger} -> ${workflow.actions[0]} -> ${workflow.actions[1]}.`;
}

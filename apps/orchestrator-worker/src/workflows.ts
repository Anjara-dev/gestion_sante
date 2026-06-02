import { proxyActivities } from '@temporalio/workflow';

const { notify } = proxyActivities({
  startToCloseTimeout: '1 minute',
});

export async function patientWorkflow(patientId: string) {
  await notify(`Processing patient ${patientId}`);
  return { patientId, status: 'processed' };
}

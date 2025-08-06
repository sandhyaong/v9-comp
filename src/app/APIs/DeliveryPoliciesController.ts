
import { BaseURL } from '../../config';

export const DeliveryPoliciesController = {
  GetAllDeliveryPolicies: BaseURL + `/api/DeliveryPolicies/GetAllDeliveryPolicies`,
  GetDeliveryPolicyDetails: BaseURL + `/api/DeliveryPolicies/GetDeliveryPolicyDetails`,
  CreateDeliveryPolicy: BaseURL + `/api/DeliveryPolicies/CreateDeliveryPolicy`,
  UpdateDeliveryPolicy: BaseURL + `/api/DeliveryPolicies/UpdateDeliveryPolicy`,
  RemoveDeliveryPolicy: BaseURL + `/api/DeliveryPolicies/RemoveDeliveryPolicy`,
  RemoveMultipleDeliveryPolicy: BaseURL + `/api/DeliveryPolicies/RemoveMultipleDeliveryPolicy`,
}
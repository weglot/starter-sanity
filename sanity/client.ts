import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

// Reads published content from Sanity. No token needed: the dataset is public.
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "published",
});

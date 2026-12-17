"use client";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";
import { weglotTool } from "./sanity/weglotTool";

export default defineConfig({
  name: "default",
  title: "Vantelo (Weglot demo)",
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [structureTool()],
  tools: (prev) => [...prev, weglotTool()],
});

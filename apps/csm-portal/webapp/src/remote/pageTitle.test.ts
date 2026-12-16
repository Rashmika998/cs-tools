// Copyright (c) 2026 WSO2 LLC. (https://www.wso2.com).
//
// WSO2 LLC. licenses this file to you under the Apache License,
// Version 2.0 (the "License"); you may not use this file except
// in compliance with the License.
// You may obtain a copy of the License at
//
// http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing,
// software distributed under the License is distributed on an
// "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
// KIND, either express or implied.  See the License for the
// specific language governing permissions and limitations
// under the License.
import { describe, expect, it } from "vitest";
import { identifierOf } from "./pageTitle";

describe("identifierOf", () => {
  it("keeps only the identifier of a recorded title, never the subject", () => {
    expect(identifierOf("CS0451997 / WSO2-123 · Login fails after upgrade")).toBe("CS0451997 / WSO2-123");
  });

  it("gives nothing for a title that is the subject alone, or no title", () => {
    expect(identifierOf("Login fails after upgrade")).toBeUndefined();
    expect(identifierOf(undefined)).toBeUndefined();
  });
});

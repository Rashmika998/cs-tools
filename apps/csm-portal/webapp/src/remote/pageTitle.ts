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

/**
 * The identifier part of a recorded title ("CS0451997" from "CS0451997 · <subject>"),
 * or undefined when the title has none (a case with no number is named by its
 * subject alone, which must not leave the portal).
 */
export function identifierOf(title: string | undefined): string | undefined {
  if (!title) return undefined;
  const cut = title.indexOf(" · ");
  return cut > 0 ? title.slice(0, cut) : undefined;
}

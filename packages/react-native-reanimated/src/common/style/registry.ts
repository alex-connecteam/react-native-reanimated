'use strict';
import { ReanimatedError } from '../errors';
import type { UnknownRecord } from '../types';
import { isReactNativeViewName } from '../utils/guards';
import {
  createNativePropsBuilder,
  type NativePropsBuilder,
  type PropsBuilderConfig,
  stylePropsBuilder,
} from './propsBuilder';

export const ERROR_MESSAGES = {
  propsBuilderNotFound: (
<<<<<<< HEAD
    componentName: string,
    componentNameJS?: string
  ) => {
    const compoundComponentName = getCompoundComponentName(
      componentName,
=======
    componentNameNative: string,
    componentNameJS?: string
  ) => {
    const compoundComponentName = getCompoundComponentName(
      componentNameNative,
>>>>>>> 27816af6ab (childName -> nativeName)
      componentNameJS
    );

    const namesPart = componentNameJS
<<<<<<< HEAD
      ? `${compoundComponentName} or ${componentName}`
      : componentName;
=======
      ? `${compoundComponentName} or ${componentNameNative}`
      : componentNameNative;
>>>>>>> 27816af6ab (childName -> nativeName)

    return `CSS props builder for component ${namesPart} was not found`;
  },
};

const DEFAULT_SEPARATELY_INTERPOLATED_NESTED_PROPERTIES = new Set<string>([
  'boxShadow',
  'shadowOffset',
  'textShadowOffset',
  'transformOrigin',
]);

const COMPONENT_SEPARATELY_INTERPOLATED_NESTED_PROPERTIES = new Map<
  string,
  Set<string>
>();

const PROPS_BUILDERS = new Map<string, NativePropsBuilder>();

export function hasPropsBuilder(
<<<<<<< HEAD
  componentName: string,
  componentNameJS?: string
): boolean {
  const compoundComponentName = getCompoundComponentName(
    componentName,
=======
  componentNameNative: string,
  componentNameJS?: string
): boolean {
  const compoundComponentName = getCompoundComponentName(
    componentNameNative,
>>>>>>> 27816af6ab (childName -> nativeName)
    componentNameJS
  );

  return (
    !!PROPS_BUILDERS.get(compoundComponentName) ||
    !!PROPS_BUILDERS.get(componentNameNative) ||
    isReactNativeViewName(componentNameNative)
  );
}

export function getPropsBuilder(
<<<<<<< HEAD
  componentName: string,
  componentNameJS?: string
): NativePropsBuilder {
  const compoundComponentName = getCompoundComponentName(
    componentName,
=======
  componentNameNative: string,
  componentNameJS?: string
): NativePropsBuilder {
  const compoundComponentName = getCompoundComponentName(
    componentNameNative,
>>>>>>> 27816af6ab (childName -> nativeName)
    componentNameJS
  );

  const componentPropsBuilder =
    PROPS_BUILDERS.get(compoundComponentName) ??
    PROPS_BUILDERS.get(componentNameNative);

  if (componentPropsBuilder) {
    return componentPropsBuilder;
  }

  if (isReactNativeViewName(componentNameNative)) {
    // This captures all React Native components (prefixed with RCT)
    return stylePropsBuilder;
  }

  throw new ReanimatedError(
    ERROR_MESSAGES.propsBuilderNotFound(componentName, componentNameJS)
  );
}

export function registerComponentPropsBuilder<P extends UnknownRecord>(
  componentNameNative: string,
  config: PropsBuilderConfig<P>,
  options: {
    separatelyInterpolatedNestedProperties?: readonly string[];
    componentNameJS?: string;
  } = {}
) {
  const compoundComponentName = getCompoundComponentName(
    componentName,
    options.componentNameJS
  );
  PROPS_BUILDERS.set(compoundComponentName, createNativePropsBuilder(config));

  // If the generalized version is missing but a specialization is provided,
  // initialize the generalization with the default config.
  if (options.componentNameJS && !hasPropsBuilder(componentName)) {
    PROPS_BUILDERS.set(componentName, createNativePropsBuilder(config));

    if (options.separatelyInterpolatedNestedProperties?.length) {
      COMPONENT_SEPARATELY_INTERPOLATED_NESTED_PROPERTIES.set(
        componentNameNative,
        new Set(options.separatelyInterpolatedNestedProperties)
      );
    }
  }

  if (options.separatelyInterpolatedNestedProperties?.length) {
    COMPONENT_SEPARATELY_INTERPOLATED_NESTED_PROPERTIES.set(
      compoundComponentName,
      new Set(options.separatelyInterpolatedNestedProperties)
    );
  }
}

export function getSeparatelyInterpolatedNestedProperties(
  componentName: string,
  componentNameJS?: string
): ReadonlySet<string> {
  const compoundComponentName = getCompoundComponentName(
    componentName,
    componentNameJS
  );
  return (
    COMPONENT_SEPARATELY_INTERPOLATED_NESTED_PROPERTIES.get(
      compoundComponentName
    ) ??
    COMPONENT_SEPARATELY_INTERPOLATED_NESTED_PROPERTIES.get(componentNameNative) ??
    DEFAULT_SEPARATELY_INTERPOLATED_NESTED_PROPERTIES
  );
}

function getCompoundComponentName(
  componentName: string,
  componentNameJS?: string
): string {
  return componentNameJS
    ? `${componentName}$${componentNameJS}`
    : componentName;
}

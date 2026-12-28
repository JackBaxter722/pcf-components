import * as React from "react";
import {
    Button,
    MessageBar as FluentMessageBar,
    MessageBarActions,
    MessageBarBody,
    MessageBarGroup,
    MessageBarTitle,
} from "@fluentui/react-components";
import type { MessageBarIntent } from "@fluentui/react-components";
import { OpenState, useOpenState } from "../../../core/openState";

export interface MessageBarViewProps {
    state: OpenState;
    intent: MessageBarIntent;
    title: string;
    text: string;
    actionLabel: string;
    dismissible: boolean;
    layout: "auto" | "multiline" | "singleline";
    shape: "rounded" | "square";
    politeness: "polite" | "assertive" | undefined;
    dismissLabel: string;
    onAction: () => void;
    onDismiss: () => void;
}

export const MessageBarView: React.FC<MessageBarViewProps> = (props) => {
    const visible = useOpenState(props.state);
    const showActions = Boolean(props.actionLabel) || props.dismissible;

    // MessageBarGroup stays mounted, with the message as its only child, so Fluent's own
    // exit-only presence animation (same mechanism as removing one row from a dataset-driven
    // list) can play when the message is hidden, instead of the whole group unmounting at once.
    return (
        <MessageBarGroup animate="exit-only">
            {visible
                ? [
                      <FluentMessageBar key="message" intent={props.intent} layout={props.layout} shape={props.shape} politeness={props.politeness}>
                          <MessageBarBody>
                              {props.title ? <MessageBarTitle>{props.title}</MessageBarTitle> : undefined}
                              {props.text}
                          </MessageBarBody>
                          {showActions ? (
                              <MessageBarActions
                                  containerAction={
                                      props.dismissible ? (
                                          <Button appearance="transparent" size="small" aria-label={props.dismissLabel} onClick={props.onDismiss}>
                                              ✕
                                          </Button>
                                      ) : undefined
                                  }
                              >
                                  {props.actionLabel ? <Button onClick={props.onAction}>{props.actionLabel}</Button> : undefined}
                              </MessageBarActions>
                          ) : undefined}
                      </FluentMessageBar>,
                  ]
                : []}
        </MessageBarGroup>
    );
};

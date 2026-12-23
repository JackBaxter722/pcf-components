import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { AppHeaderView } from "./AppHeader";

export class AppHeader implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private searchValue = "";
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        this.size.attach(context);
        this.searchValue = context.parameters.SearchValue.raw ?? "";
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        this.searchValue = p.SearchValue.raw ?? "";

        return withSizeReporting(
            this.size,
            React.createElement(AppHeaderView, {
                title: p.Title.raw ?? "",
                showMenuButton: p.ShowMenuButton.raw === true,
                showSearch: p.ShowSearch.raw === true,
                searchValue: this.searchValue,
                searchPlaceholder: p.SearchPlaceholder.raw ?? "Search",
                showNotifications: p.ShowNotifications.raw === true,
                notificationCount: p.NotificationCount.raw ?? 0,
                showUser: p.ShowUser.raw === true,
                userDisplayName: p.UserDisplayName.raw,
                onMenuToggle: () => this.context.events.OnMenuToggle(),
                onSearchChange: (value) => {
                    this.searchValue = value;
                    this.notifyOutputChanged();
                    this.context.events.OnChange();
                },
                onSearchSubmit: () => this.context.events.OnSearchSubmit(),
                onNotificationsClick: () => this.context.events.OnNotificationsClick(),
                onUserClick: () => this.context.events.OnUserClick(),
            }),
        );
    }

    public getOutputs(): IOutputs {
        return {
            SearchValue: this.searchValue,
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

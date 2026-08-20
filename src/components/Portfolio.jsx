import { Component } from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';
import projects from '../projects';

class Portfolio extends Component {
  constructor(props) {
    super(props);

    this.projects = projects;
    this.filters = ['All', 'Websites', 'Flayers', 'Business Cards'];
    this.state = {
      selected: 'All',
    };
  }

  onSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  render() {
    const { selected } = this.state;
    const filteredProjects =
      selected === 'All'
        ? this.projects
        : this.projects.filter((project) => project.category === selected);

    return (
      <div className="portfolio">
        <Toolbar
          filters={this.filters}
          selected={selected}
          onSelectFilter={this.onSelectFilter}
        />
        <ProjectList projects={filteredProjects} />
      </div>
    );
  }
}

export default Portfolio;
